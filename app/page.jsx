import Link from "next/link";
import Image from "next/image";
import {
  HERO,
  STATS,
  BROKERAGES,
  SERVICES,
  STEPS,
  PRICING,
  SERVICE_AREA,
  TESTIMONIALS,
  FAQ,
  BUSINESS,
} from "@/lib/constants";

function CheckIcon() {
  return (
    <svg className="mt-0.5 h-5 w-5 flex-none text-red" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 011.4-1.4l3.1 3.1 6.8-6.8a1 1 0 011.4 0z" clipRule="evenodd" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(60% 60% at 80% 10%, rgba(191,10,48,0.45) 0%, transparent 60%), radial-gradient(50% 50% at 0% 100%, rgba(42,79,143,0.6) 0%, transparent 60%)",
          }}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:py-28">
          <div className="rise-in">
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              {HERO.headline}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{HERO.sub}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/order"
                className="inline-flex items-center justify-center rounded-xl bg-red px-7 py-4 text-base font-bold text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-red-dark"
              >
                {HERO.cta}
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center rounded-xl border border-white/25 px-7 py-4 text-base font-bold text-white transition-colors hover:bg-white/10"
              >
                Call {BUSINESS.phone}
              </a>
            </div>
          </div>
          <div className="hidden justify-center lg:flex">
            <div className="rounded-3xl bg-white/5 p-8 ring-1 ring-white/10 backdrop-blur">
              <Image src="/logo.png" alt="TX POSTS" width={260} height={260} priority className="h-64 w-64 drop-shadow-2xl" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="relative border-t border-white/10 bg-navy-dark/60">
          <div className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-white/10 px-4 sm:px-6">
            {STATS.map((s) => (
              <div key={s.label} className="px-2 py-7 text-center">
                <div className="text-2xl font-extrabold text-white sm:text-3xl">{s.value}</div>
                <div className="mt-1 text-xs font-medium text-white/60 sm:text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brokerages */}
      <section className="border-b border-black/5 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <p className="text-center text-sm font-semibold text-ink/50">
            Trusted by agents at the top brokerages in DFW
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {BROKERAGES.map((b) => (
              <span key={b} className="text-base font-bold text-navy/70 sm:text-lg">
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="anchor-offset bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Everything your listing needs
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-ink/60">
            From install to removal, we handle the signs so you can handle the deals.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <h3 className="text-lg font-bold text-navy">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            How it works
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <div key={s.title} className="relative rounded-2xl bg-cream p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-lg font-extrabold text-white">
                  {i + 1}
                </div>
                <h3 className="mt-4 text-lg font-bold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="anchor-offset bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Simple, flat pricing
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-ink/60">
            No contracts. No surprises. Billed once a month for everything you ordered.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRICING.map((p) => (
              <div
                key={p.name}
                className={`flex flex-col rounded-2xl bg-white p-6 shadow-sm ${
                  p.featured ? "ring-2 ring-red" : "border border-black/5"
                }`}
              >
                {p.featured && (
                  <span className="mb-3 inline-block w-fit rounded-md bg-red px-2.5 py-1 text-xs font-bold text-white">
                    Most Popular
                  </span>
                )}
                <h3 className="text-base font-bold text-navy">{p.name}</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-navy">{p.price}</span>
                  <span className="text-sm font-medium text-ink/50">/ install</span>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2 text-sm text-ink/70">
                      <CheckIcon />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/order"
                  className={`mt-6 rounded-lg px-4 py-3 text-center text-sm font-bold transition-colors ${
                    p.featured
                      ? "bg-red text-white hover:bg-red-dark"
                      : "bg-navy text-white hover:bg-navy-dark"
                  }`}
                >
                  Request This
                </Link>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-ink/55">
            Add-ons available at checkout: solar lights, brochure boxes, lockbox install, and riders.
            Need it fast? Specific-day and next-business-day installs are +$50.
          </p>
        </div>
      </section>

      {/* Service area */}
      <section id="service-area" className="anchor-offset bg-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">
            Serving Tarrant County &amp; DFW
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-white/70">
            Proudly installing across the metroplex. Don't see your city? Just ask.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {SERVICE_AREA.map((c) => (
              <span
                key={c}
                className="rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/15"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            What agents say
          </h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="flex flex-col rounded-2xl border border-black/5 bg-cream p-7">
                <div className="text-2xl leading-none text-red">&ldquo;</div>
                <blockquote className="mt-2 flex-1 text-sm leading-relaxed text-ink/75">{t.quote}</blockquote>
                <figcaption className="mt-5">
                  <div className="text-sm font-bold text-navy">{t.name}</div>
                  <div className="text-xs text-ink/55">{t.title}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="anchor-offset bg-cream">
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Frequently asked questions
          </h2>
          <div className="mt-10 space-y-3">
            {FAQ.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-black/5 bg-white p-5 open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-navy">
                  {item.q}
                  <span className="text-red transition-transform group-open:rotate-45">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                      <line x1="10" y1="4" x2="10" y2="16" />
                      <line x1="4" y1="10" x2="16" y2="10" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
          <div className="overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center text-white sm:px-12">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Ready to get started?</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/75">
              Submit your install request in under two minutes. We'll confirm your window within 24 hours.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/order"
                className="inline-flex items-center justify-center rounded-xl bg-red px-8 py-4 text-base font-bold text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-red-dark"
              >
                Request Installation
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center rounded-xl border border-white/25 px-8 py-4 text-base font-bold text-white transition-colors hover:bg-white/10"
              >
                Call {BUSINESS.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
