"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  POST_TYPES,
  ADDONS,
  RIDERS,
  SCHEDULING,
  computeQuote,
  money,
} from "@/lib/pricing";
import { BUSINESS } from "@/lib/constants";

const STEP_LABELS = ["Contact", "Service", "Details", "Schedule", "Review"];

const OTHER_TYPES = [
  "Relocation / move post",
  "Maintenance or repair",
  "Rider swap",
  "Lockbox install",
  "Other (describe below)",
];

const inputCls =
  "w-full rounded-lg border border-black/15 bg-white px-4 py-3 text-base text-ink outline-none transition-colors focus:border-navy focus:ring-2 focus:ring-navy/20";
const labelCls = "block text-sm font-semibold text-ink/80";

function todayStr() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

const EMPTY = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  brokerage: "",
  smsConsent: false,
  service: "install",
  postType: "wood",
  address: "",
  city: "",
  zip: "",
  addons: [],
  riders: "none",
  gateCode: "",
  signDisposition: "storage",
  returnAddress: "",
  storeLockbox: false,
  shackleCode: "",
  otherServiceType: "",
  description: "",
  scheduling: "standard",
  preferredDate: "",
  specificDate: "",
  specialInstructions: "",
};

export default function OrderPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const set = (patch) => setForm((f) => ({ ...f, ...patch }));
  const toggleAddon = (key) =>
    setForm((f) => ({
      ...f,
      addons: f.addons.includes(key) ? f.addons.filter((a) => a !== key) : [...f.addons, key],
    }));

  const quote = useMemo(() => computeQuote(form), [form]);

  const min = todayStr();

  function validateStep(s) {
    if (s === 0) {
      if (!form.firstName.trim() || !form.lastName.trim()) return "Please enter your first and last name.";
      if (form.phone.replace(/\D/g, "").length < 10) return "Please enter a valid phone number.";
      if (!/^\S+@\S+\.\S+$/.test(form.email)) return "Please enter a valid email address.";
      if (!form.smsConsent) return "Please agree to receive text messages to continue.";
    }
    if (s === 2) {
      if (form.service === "install") {
        if (!form.postType) return "Please choose a post type.";
        if (!form.address.trim() || !form.city.trim() || !form.zip.trim())
          return "Please enter the full property address.";
      }
      if (form.service === "remove") {
        if (!form.address.trim() || !form.city.trim() || !form.zip.trim())
          return "Please enter the property address.";
        if (form.signDisposition === "return_address" && !form.returnAddress.trim())
          return "Please enter the address to return the sign to.";
        if (form.storeLockbox && !form.shackleCode.trim())
          return "Please enter the shackle code for the Supra/lockbox.";
      }
      if (form.service === "other") {
        if (!form.otherServiceType) return "Please select what you need.";
        if (!form.description.trim()) return "Please describe what you need.";
      }
    }
    if (s === 3) {
      if (form.scheduling === "standard" && !form.preferredDate) return "Please choose a preferred start date.";
      if (form.scheduling === "specific_day" && !form.specificDate) return "Please choose your exact install date.";
    }
    return "";
  }

  function next() {
    const msg = validateStep(step);
    if (msg) {
      setError(msg);
      return;
    }
    setError("");
    setStep((s) => Math.min(s + 1, STEP_LABELS.length - 1));
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function back() {
    setError("");
    setStep((s) => Math.max(s - 1, 0));
  }

  async function submit() {
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Something went wrong. Please try again or call us.");
        setSubmitting(false);
        return;
      }
      setResult(data);
    } catch {
      setError("Network error. Please try again or call us at " + BUSINESS.phone + ".");
      setSubmitting(false);
    }
  }

  /* ---------- Success screen ---------- */
  if (result) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red/10">
          <svg className="h-9 w-9 text-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-navy">Request submitted!</h1>
        <p className="mt-3 text-ink/65">
          Thanks, {form.firstName}. We've received your request and will confirm your installation window
          shortly. A text confirmation is on its way.
        </p>
        <div className="mt-6 rounded-2xl border border-black/10 bg-cream p-6">
          <div className="text-xs font-semibold uppercase tracking-wide text-ink/50">Your confirmation code</div>
          <div className="mt-1 text-2xl font-extrabold tracking-wide text-navy">{result.confirmationCode}</div>
        </div>
        <p className="mt-6 text-sm text-ink/55">
          Questions? Call us at{" "}
          <a href={BUSINESS.phoneHref} className="font-semibold text-navy underline">
            {BUSINESS.phone}
          </a>
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white hover:bg-navy-dark"
        >
          Back to home
        </Link>
      </div>
    );
  }

  /* ---------- Wizard ---------- */
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-center text-3xl font-extrabold tracking-tight text-navy">Request an Install</h1>
      <p className="mt-2 text-center text-ink/60">No payment today. Jobs are billed on your monthly invoice.</p>

      {/* Stepper */}
      <div className="mt-8 flex items-center justify-between">
        {STEP_LABELS.map((label, i) => (
          <div key={label} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition-colors ${
                  i < step
                    ? "bg-red text-white"
                    : i === step
                    ? "bg-navy text-white"
                    : "bg-black/10 text-ink/50"
                }`}
              >
                {i < step ? "✓" : i + 1}
              </div>
              <span className={`mt-1.5 hidden text-xs font-semibold sm:block ${i === step ? "text-navy" : "text-ink/45"}`}>
                {label}
              </span>
            </div>
            {i < STEP_LABELS.length - 1 && (
              <div className={`mx-1 h-0.5 flex-1 ${i < step ? "bg-red" : "bg-black/10"}`} />
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-black/10 bg-white p-6 shadow-sm sm:p-8">
        {/* STEP 1 — Contact */}
        {step === 0 && (
          <div className="space-y-5">
            <h2 className="text-xl font-bold text-navy">Your contact info</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls}>First name *</label>
                <input className={`mt-1.5 ${inputCls}`} value={form.firstName} onChange={(e) => set({ firstName: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Last name *</label>
                <input className={`mt-1.5 ${inputCls}`} value={form.lastName} onChange={(e) => set({ lastName: e.target.value })} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Phone *</label>
              <input type="tel" className={`mt-1.5 ${inputCls}`} value={form.phone} onChange={(e) => set({ phone: e.target.value })} />
            </div>
            <div>
              <label className={labelCls}>Email *</label>
              <input type="email" className={`mt-1.5 ${inputCls}`} value={form.email} onChange={(e) => set({ email: e.target.value })} />
            </div>
            <div>
              <label className={labelCls}>Brokerage (optional)</label>
              <input className={`mt-1.5 ${inputCls}`} value={form.brokerage} onChange={(e) => set({ brokerage: e.target.value })} />
            </div>
            <label className="flex cursor-pointer items-start gap-3 rounded-lg bg-cream p-4 text-sm text-ink/70">
              <input
                type="checkbox"
                className="mt-0.5 h-5 w-5 flex-none accent-navy"
                checked={form.smsConsent}
                onChange={(e) => set({ smsConsent: e.target.checked })}
              />
              <span>
                I agree to receive service-related text messages from TX POSTS at the number provided
                (scheduling, confirmations, on-the-way alerts). Msg &amp; data rates may apply. Reply STOP to opt out.
              </span>
            </label>
          </div>
        )}

        {/* STEP 2 — Service */}
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-navy">What do you need?</h2>
            {[
              { key: "install", title: "Install", desc: "New sign post installation" },
              { key: "remove", title: "Remove", desc: "Pick up an existing sign" },
              { key: "other", title: "Other", desc: "Relocation, maintenance, rider swap, etc." },
            ].map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => set({ service: opt.key })}
                className={`flex w-full items-center justify-between rounded-xl border-2 p-5 text-left transition-colors ${
                  form.service === opt.key ? "border-navy bg-navy/5" : "border-black/10 hover:border-navy/40"
                }`}
              >
                <span>
                  <span className="block text-base font-bold text-navy">{opt.title}</span>
                  <span className="block text-sm text-ink/60">{opt.desc}</span>
                </span>
                <span className={`h-5 w-5 flex-none rounded-full border-2 ${form.service === opt.key ? "border-navy bg-navy" : "border-black/25"}`} />
              </button>
            ))}
          </div>
        )}

        {/* STEP 3 — Details */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-navy">Details</h2>

            {form.service === "install" && (
              <>
                <div className="grid gap-4">
                  <div>
                    <label className={labelCls}>Property address *</label>
                    <input className={`mt-1.5 ${inputCls}`} value={form.address} onChange={(e) => set({ address: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>City *</label>
                      <input className={`mt-1.5 ${inputCls}`} value={form.city} onChange={(e) => set({ city: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>ZIP *</label>
                      <input className={`mt-1.5 ${inputCls}`} value={form.zip} onChange={(e) => set({ zip: e.target.value })} />
                    </div>
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Post type *</label>
                  <div className="mt-2 grid gap-3 sm:grid-cols-2">
                    {Object.entries(POST_TYPES).map(([key, p]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => set({ postType: key })}
                        className={`flex items-center justify-between rounded-xl border-2 p-4 text-left transition-colors ${
                          form.postType === key ? "border-navy bg-navy/5" : "border-black/10 hover:border-navy/40"
                        }`}
                      >
                        <span className="text-sm font-semibold text-navy">{p.label}</span>
                        <span className="text-sm font-bold text-red">{money(p.price)}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Add-ons (optional)</label>
                  <div className="mt-2 space-y-2">
                    {Object.entries(ADDONS).map(([key, a]) => (
                      <label
                        key={key}
                        className={`flex cursor-pointer items-center justify-between rounded-lg border p-3.5 ${
                          form.addons.includes(key) ? "border-navy bg-navy/5" : "border-black/10"
                        }`}
                      >
                        <span className="flex items-center gap-3 text-sm font-medium text-ink/80">
                          <input type="checkbox" className="h-5 w-5 accent-navy" checked={form.addons.includes(key)} onChange={() => toggleAddon(key)} />
                          {a.label}
                        </span>
                        <span className="text-sm font-bold text-red">+{money(a.price)}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Riders (optional)</label>
                  <div className="mt-2 space-y-2">
                    {Object.entries(RIDERS).map(([key, r]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => set({ riders: key })}
                        className={`flex w-full items-center justify-between rounded-lg border p-3.5 text-left ${
                          form.riders === key ? "border-navy bg-navy/5" : "border-black/10 hover:border-navy/40"
                        }`}
                      >
                        <span className="text-sm font-medium text-ink/80">{r.label}</span>
                        <span className="text-sm font-bold text-red">{r.price ? `+${money(r.price)}` : "Free"}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Gate code / access notes (optional)</label>
                  <input className={`mt-1.5 ${inputCls}`} value={form.gateCode} onChange={(e) => set({ gateCode: e.target.value })} />
                </div>
              </>
            )}

            {form.service === "remove" && (
              <>
                <div className="grid gap-4">
                  <div>
                    <label className={labelCls}>Property address *</label>
                    <input className={`mt-1.5 ${inputCls}`} value={form.address} onChange={(e) => set({ address: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>City *</label>
                      <input className={`mt-1.5 ${inputCls}`} value={form.city} onChange={(e) => set({ city: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>ZIP *</label>
                      <input className={`mt-1.5 ${inputCls}`} value={form.zip} onChange={(e) => set({ zip: e.target.value })} />
                    </div>
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Sign disposition *</label>
                  <div className="mt-2 space-y-2">
                    {[
                      { key: "storage", label: "Keep in TX POSTS storage (free)" },
                      { key: "brokerage", label: "Return to my brokerage" },
                      { key: "return_address", label: "Return to a specific address" },
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => set({ signDisposition: opt.key })}
                        className={`flex w-full items-center justify-between rounded-lg border p-3.5 text-left ${
                          form.signDisposition === opt.key ? "border-navy bg-navy/5" : "border-black/10 hover:border-navy/40"
                        }`}
                      >
                        <span className="text-sm font-medium text-ink/80">{opt.label}</span>
                      </button>
                    ))}
                  </div>
                  {form.signDisposition === "return_address" && (
                    <input
                      className={`mt-3 ${inputCls}`}
                      placeholder="Return address"
                      value={form.returnAddress}
                      onChange={(e) => set({ returnAddress: e.target.value })}
                    />
                  )}
                </div>

                {/* Request #4 — Supra/lockbox storage */}
                <div className="rounded-xl border border-black/10 bg-cream p-4">
                  <label className="flex cursor-pointer items-start gap-3 text-sm font-medium text-ink/80">
                    <input
                      type="checkbox"
                      className="mt-0.5 h-5 w-5 flex-none accent-navy"
                      checked={form.storeLockbox}
                      onChange={(e) => set({ storeLockbox: e.target.checked })}
                    />
                    <span>
                      Remove &amp; store my Supra/lockbox <span className="font-bold text-red">(complimentary)</span>
                    </span>
                  </label>
                  {form.storeLockbox && (
                    <div className="mt-3">
                      <label className={labelCls}>Shackle code / combo *</label>
                      <input
                        className={`mt-1.5 ${inputCls}`}
                        placeholder="e.g. 1234"
                        value={form.shackleCode}
                        onChange={(e) => set({ shackleCode: e.target.value })}
                      />
                      <p className="mt-1 text-xs text-ink/50">We need this to remove the lockbox from the door.</p>
                    </div>
                  )}
                </div>
              </>
            )}

            {form.service === "other" && (
              <>
                <div>
                  <label className={labelCls}>What do you need? *</label>
                  <select
                    className={`mt-1.5 ${inputCls}`}
                    value={form.otherServiceType}
                    onChange={(e) => set({ otherServiceType: e.target.value })}
                  >
                    <option value="">Select...</option>
                    {OTHER_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Property address (optional)</label>
                  <input className={`mt-1.5 ${inputCls}`} value={form.address} onChange={(e) => set({ address: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Description *</label>
                  <textarea
                    rows={4}
                    className={`mt-1.5 ${inputCls}`}
                    value={form.description}
                    onChange={(e) => set({ description: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelCls}>Gate code / access notes (optional)</label>
                  <input className={`mt-1.5 ${inputCls}`} value={form.gateCode} onChange={(e) => set({ gateCode: e.target.value })} />
                </div>
              </>
            )}

            <div>
              <label className={labelCls}>Special instructions (optional)</label>
              <textarea
                rows={3}
                className={`mt-1.5 ${inputCls}`}
                value={form.specialInstructions}
                onChange={(e) => set({ specialInstructions: e.target.value })}
              />
            </div>
          </div>
        )}

        {/* STEP 4 — Schedule */}
        {step === 3 && (
          <div className="space-y-5">
            <h2 className="text-xl font-bold text-navy">When do you need it?</h2>
            <p className="text-sm text-ink/60">
              Choose how soon you need the job done. Specific-day and next-business-day installs include a $50 fee.
            </p>

            <div className="space-y-3">
              {/* Standard */}
              <div
                className={`rounded-xl border-2 p-4 ${form.scheduling === "standard" ? "border-navy bg-navy/5" : "border-black/10"}`}
              >
                <button type="button" className="flex w-full items-center justify-between text-left" onClick={() => set({ scheduling: "standard" })}>
                  <span>
                    <span className="block text-base font-bold text-navy">Standard</span>
                    <span className="block text-sm text-ink/60">{SCHEDULING.standard.note}</span>
                  </span>
                  <span className="text-sm font-bold text-ink/60">Included</span>
                </button>
                {form.scheduling === "standard" && (
                  <div className="mt-3">
                    <label className={labelCls}>Preferred start date *</label>
                    <input type="date" min={min} className={`mt-1.5 ${inputCls}`} value={form.preferredDate} onChange={(e) => set({ preferredDate: e.target.value })} />
                  </div>
                )}
              </div>

              {/* Specific Day — request #1: clearly separated, captures exact date */}
              <div
                className={`rounded-xl border-2 p-4 ${form.scheduling === "specific_day" ? "border-navy bg-navy/5" : "border-black/10"}`}
              >
                <button type="button" className="flex w-full items-center justify-between text-left" onClick={() => set({ scheduling: "specific_day" })}>
                  <span>
                    <span className="block text-base font-bold text-navy">Specific Day</span>
                    <span className="block text-sm text-ink/60">{SCHEDULING.specific_day.note}</span>
                  </span>
                  <span className="text-sm font-bold text-red">+{money(50)}</span>
                </button>
                {form.scheduling === "specific_day" && (
                  <div className="mt-3">
                    <label className={labelCls}>Exact install date *</label>
                    <input type="date" min={min} className={`mt-1.5 ${inputCls}`} value={form.specificDate} onChange={(e) => set({ specificDate: e.target.value })} />
                  </div>
                )}
              </div>

              {/* Next Business Day */}
              <div
                className={`rounded-xl border-2 p-4 ${form.scheduling === "next_day" ? "border-navy bg-navy/5" : "border-black/10"}`}
              >
                <button type="button" className="flex w-full items-center justify-between text-left" onClick={() => set({ scheduling: "next_day" })}>
                  <span>
                    <span className="block text-base font-bold text-navy">Next Business Day</span>
                    <span className="block text-sm text-ink/60">{SCHEDULING.next_day.note}</span>
                  </span>
                  <span className="text-sm font-bold text-red">+{money(50)}</span>
                </button>
              </div>
            </div>

            <QuoteBox quote={quote} form={form} />
          </div>
        )}

        {/* STEP 5 — Review */}
        {step === 4 && (
          <div className="space-y-5">
            <h2 className="text-xl font-bold text-navy">Review your request</h2>

            <dl className="divide-y divide-black/5 rounded-xl border border-black/10">
              <Row label="Name" value={`${form.firstName} ${form.lastName}`} />
              <Row label="Phone" value={form.phone} />
              <Row label="Email" value={form.email} />
              {form.brokerage && <Row label="Brokerage" value={form.brokerage} />}
              <Row label="Service" value={form.service === "install" ? "Install" : form.service === "remove" ? "Remove" : "Other"} />
              {form.service === "install" && <Row label="Post type" value={POST_TYPES[form.postType]?.label} />}
              {(form.service === "install" || form.service === "remove") && (form.address || form.city) && (
                <Row label="Address" value={`${form.address}, ${form.city} ${form.zip}`} />
              )}
              {form.service === "install" && form.addons.length > 0 && (
                <Row label="Add-ons" value={form.addons.map((a) => ADDONS[a].label).join(", ")} />
              )}
              {form.service === "install" && form.riders !== "none" && <Row label="Riders" value={RIDERS[form.riders].label} />}
              {form.service === "remove" && (
                <Row
                  label="Disposition"
                  value={
                    form.signDisposition === "storage"
                      ? "Keep in TX POSTS storage"
                      : form.signDisposition === "brokerage"
                      ? "Return to brokerage"
                      : `Return to: ${form.returnAddress}`
                  }
                />
              )}
              {form.service === "remove" && form.storeLockbox && (
                <Row label="Supra/lockbox" value={`Remove & store (code: ${form.shackleCode})`} />
              )}
              {form.service === "other" && <Row label="Requested" value={form.otherServiceType} />}
              {form.service === "other" && form.description && <Row label="Description" value={form.description} />}
              <Row
                label="Schedule"
                value={
                  form.scheduling === "standard"
                    ? `Standard (${form.preferredDate})`
                    : form.scheduling === "specific_day"
                    ? `Specific day (${form.specificDate})`
                    : "Next business day"
                }
              />
            </dl>

            <QuoteBox quote={quote} form={form} />

            <p className="rounded-lg bg-cream p-4 text-sm text-ink/60">
              This will be added to your monthly invoice. No payment required today.
            </p>
          </div>
        )}

        {error && (
          <div className="mt-5 rounded-lg border border-red/30 bg-red/5 p-3 text-sm font-medium text-red-dark">
            {error}
          </div>
        )}

        {/* Nav buttons */}
        <div className="mt-7 flex items-center justify-between gap-3">
          {step > 0 ? (
            <button type="button" onClick={back} className="rounded-lg border border-black/15 px-5 py-3 text-sm font-bold text-ink/70 hover:bg-cream">
              Back
            </button>
          ) : (
            <Link href="/" className="rounded-lg border border-black/15 px-5 py-3 text-sm font-bold text-ink/70 hover:bg-cream">
              Cancel
            </Link>
          )}

          {step < STEP_LABELS.length - 1 ? (
            <button type="button" onClick={next} className="rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white hover:bg-navy-dark">
              Continue
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              disabled={submitting}
              className="rounded-lg bg-red px-6 py-3 text-sm font-bold text-white hover:bg-red-dark disabled:opacity-60"
            >
              {submitting ? "Submitting..." : "Submit Request"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  if (!value) return null;
  return (
    <div className="flex justify-between gap-4 px-4 py-3 text-sm">
      <dt className="font-medium text-ink/55">{label}</dt>
      <dd className="text-right font-semibold text-ink/85">{value}</dd>
    </div>
  );
}

function QuoteBox({ quote, form }) {
  const isInstall = form.service === "install";
  return (
    <div className="rounded-xl border border-black/10 bg-white p-4">
      <div className="space-y-1.5 text-sm">
        {isInstall && (
          <Line label={`Base install (${POST_TYPES[form.postType]?.short})`} value={money(quote.base)} />
        )}
        {isInstall && quote.addonsTotal > 0 && <Line label="Add-ons" value={`+${money(quote.addonsTotal)}`} />}
        {isInstall && quote.ridersTotal > 0 && <Line label="Riders" value={`+${money(quote.ridersTotal)}`} />}
        {quote.rushFeeAmount > 0 && <Line label="Next-business-day rush" value={`+${money(quote.rushFeeAmount)}`} />}
        {quote.specificDayFeeAmount > 0 && <Line label="Specific-day fee" value={`+${money(quote.specificDayFeeAmount)}`} />}
      </div>
      <div className="mt-3 flex items-baseline justify-between border-t border-black/10 pt-3">
        <span className="text-base font-bold text-navy">Total</span>
        <span className="text-2xl font-extrabold text-navy">{money(quote.total)}</span>
      </div>
    </div>
  );
}

function Line({ label, value }) {
  return (
    <div className="flex justify-between text-ink/65">
      <span>{label}</span>
      <span className="font-semibold text-ink/85">{value}</span>
    </div>
  );
}
