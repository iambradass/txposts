// Server-only GoHighLevel REST helpers. The PIT lives in TXPOSTS_GHL_PIT and is
// never sent to the client.
import { GHL } from "@/lib/constants";

const BASE = "https://services.leadconnectorhq.com";
const VERSION = "2021-07-28";

function authHeaders() {
  const token = process.env.TXPOSTS_GHL_PIT;
  if (!token) throw new Error("Missing TXPOSTS_GHL_PIT environment variable");
  return {
    Authorization: `Bearer ${token}`,
    Version: VERSION,
    "Content-Type": "application/json",
    Accept: "application/json",
  };
}

const CODE_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

// Matches the legacy format: TXP- followed by 8 uppercase alphanumerics.
export function generateConfirmationCode() {
  let code = "";
  for (let i = 0; i < 8; i++) {
    code += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
  }
  return `TXP-${code}`;
}

export async function upsertContact({ firstName, lastName, email, phone, companyName }) {
  const res = await fetch(`${BASE}/contacts/upsert`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({
      locationId: GHL.locationId,
      firstName,
      lastName,
      email,
      phone,
      companyName: companyName || undefined,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(`GHL contact upsert failed (${res.status}): ${JSON.stringify(data)}`);
  }
  const contact = data.contact || data;
  return contact.id;
}

export async function createOpportunity({ name, contactId, customFields }) {
  const res = await fetch(`${BASE}/opportunities/`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({
      pipelineId: GHL.pipelineId,
      locationId: GHL.locationId,
      pipelineStageId: GHL.newRequestStageId,
      name,
      status: "open",
      contactId,
      customFields,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(`GHL opportunity create failed (${res.status}): ${JSON.stringify(data)}`);
  }
  return data.opportunity || data;
}
