import { NextResponse } from "next/server";
import { GHL as GHL_CFG } from "@/lib/constants";
import { computeQuote, POST_TYPES, RIDERS } from "@/lib/pricing";
import { upsertContact, createOpportunity, generateConfirmationCode } from "@/lib/ghl";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const F = GHL_CFG.fields;

// Convert "YYYY-MM-DD" to epoch ms at noon UTC (avoids timezone day-shift).
function dateToMs(dateStr) {
  if (!dateStr) return null;
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return null;
  return Date.UTC(y, m - 1, d, 12, 0, 0);
}

function nextBusinessDayMs() {
  const now = new Date();
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 12));
  do {
    d.setUTCDate(d.getUTCDate() + 1);
  } while (d.getUTCDay() === 0 || d.getUTCDay() === 6); // skip Sun/Sat
  return d.getTime();
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const {
    firstName = "",
    lastName = "",
    phone = "",
    email = "",
    brokerage = "",
    smsConsent = false,
    service = "install",
    postType = "",
    address = "",
    city = "",
    zip = "",
    addons = [],
    riders = "none",
    scheduling = "standard",
    preferredDate = "",
    specificDate = "",
    signDisposition = "",
    returnAddress = "",
    storeLockbox = false,
    shackleCode = "",
    otherServiceType = "",
    description = "",
    gateCode = "",
    specialInstructions = "",
  } = body || {};

  // --- Server-side validation ---
  if (!firstName.trim() || !lastName.trim() || !phone.trim() || !email.trim()) {
    return NextResponse.json({ ok: false, error: "Name, phone, and email are required." }, { status: 400 });
  }
  if (!smsConsent) {
    return NextResponse.json({ ok: false, error: "SMS consent is required to submit a request." }, { status: 400 });
  }
  if (!["install", "remove", "other"].includes(service)) {
    return NextResponse.json({ ok: false, error: "Invalid service type." }, { status: 400 });
  }
  if (service === "install" && !POST_TYPES[postType]) {
    return NextResponse.json({ ok: false, error: "Please choose a post type." }, { status: 400 });
  }

  // --- Authoritative pricing recompute (never trust the client) ---
  const quote = computeQuote({ service, postType, addons, riders, scheduling });

  // --- Resolve the scheduled date so it always lands on the opportunity ---
  let scheduledMs = null;
  if (scheduling === "specific_day") scheduledMs = dateToMs(specificDate);
  else if (scheduling === "next_day") scheduledMs = nextBusinessDayMs();
  else scheduledMs = dateToMs(preferredDate);

  // --- Build the opportunity name to match the existing scheme ---
  let oppName;
  if (service === "install") oppName = `install  ${POST_TYPES[postType].short}`;
  else oppName = service;

  // --- Assemble custom fields ---
  const cf = [];
  const put = (id, value) => {
    if (id && value !== undefined && value !== null && value !== "") cf.push({ id, field_value: value });
  };

  put(F.service_type, service);
  put(F.confirmation_code, generateConfirmationCode());
  put(F.scheduling_type, scheduling);
  // Legacy combined rush fee (kept populated for back-compat) + the new split fields.
  put(F.rush_fee, String(quote.expediteFee));
  put(F.rush_fee_amount, String(quote.rushFeeAmount));
  put(F.specific_day_fee_amount, String(quote.specificDayFeeAmount));
  put(F.base_price, String(quote.base));
  put(F.addons_total, String(quote.addonsTotal));
  put(F.riders_total, String(quote.ridersTotal));
  if (scheduledMs) cf.push({ id: F.scheduled_install_date, field_value: scheduledMs });

  const notesParts = [];

  if (service === "install") {
    put(F.install_address, address);
    put(F.city, city);
    put(F.zip, zip);
    put(F.post_type, POST_TYPES[postType].label);
    put(F.addon_solar, addons.includes("solar") ? "Yes" : "");
    put(F.addon_brochure, addons.includes("brochure") ? "Yes" : "");
    put(F.addon_lockbox, addons.includes("lockbox") ? "Yes" : "");
    const riderLabel = RIDERS[riders] ? RIDERS[riders].label : "No riders";
    put(F.rider_selection, riderLabel);
    put(F.addon_riders, riders === "none" ? "" : riderLabel);
    if (riders === "one") put(F.single_rider_count, "1");
    if (riders === "two") put(F.single_rider_count, "2");
    if (riders === "pack") put(F.rider_3pack, "Yes");
    if (gateCode) put(F.gate_code, gateCode);
  } else if (service === "remove") {
    put(F.install_address, address);
    put(F.city, city);
    put(F.zip, zip);
    put(F.sign_disposition, signDisposition);
    if (signDisposition && returnAddress) notesParts.push(`Return address: ${returnAddress}`);
    put(F.supralockbox_storage, storeLockbox ? "Yes - remove & store Supra/lockbox" : "No");
    if (storeLockbox && shackleCode) put(F.shackle_code, shackleCode);
  } else if (service === "other") {
    if (address) put(F.install_address, address);
    if (city) put(F.city, city);
    if (zip) put(F.zip, zip);
    if (otherServiceType) notesParts.push(`Requested: ${otherServiceType}`);
    if (gateCode) put(F.gate_code, gateCode);
  }

  if (description) notesParts.push(description);
  if (specialInstructions) notesParts.push(`Special instructions: ${specialInstructions}`);
  if (notesParts.length) put(F.job_notes, notesParts.join("\n"));

  // Confirmation code value (we generated it above; recover it for the response)
  const confEntry = cf.find((c) => c.id === F.confirmation_code);
  const confirmationCode = confEntry ? confEntry.field_value : null;

  try {
    const contactId = await upsertContact({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      companyName: brokerage.trim(),
    });

    await createOpportunity({ name: oppName, contactId, customFields: cf });

    return NextResponse.json({ ok: true, confirmationCode, total: quote.total });
  } catch (err) {
    console.error("Order submission failed:", err);
    return NextResponse.json(
      { ok: false, error: "We couldn't submit your request. Please call us at (817) 760-8288." },
      { status: 502 }
    );
  }
}
