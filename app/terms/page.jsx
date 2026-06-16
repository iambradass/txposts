import { BUSINESS } from "@/lib/constants";

export const metadata = {
  title: "Terms & Conditions",
  description: "The terms that govern TX POSTS sign post installation and removal services.",
};

export default function Terms() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Terms &amp; Conditions</h1>
      <p className="mt-3 text-sm text-ink/50">Last updated: June 15, 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink/75">
        <div>
          <h2 className="text-lg font-bold text-navy">Services</h2>
          <p className="mt-2">
            TX POSTS provides real estate sign post installation, maintenance, removal, and storage in the
            Dallas–Fort Worth area. Service requests are subject to availability and scheduling.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-navy">Billing</h2>
          <p className="mt-2">
            No payment is required at the time of request. Completed jobs accumulate throughout the month
            and are billed on a single monthly invoice. Rush and specific-day requests incur an additional
            fee as shown at checkout.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-navy">Scheduling &amp; access</h2>
          <p className="mt-2">
            You are responsible for providing accurate property information and any gate codes or access
            instructions needed to complete the job. Standard installs are completed within three business
            days of your request.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-navy">Removal &amp; storage</h2>
          <p className="mt-2">
            Removal of a TX POSTS post is complimentary once your listing sells. Customer-supplied posts,
            frames, panels, and riders may be stored or returned per the disposition you select.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-navy">Contact</h2>
          <p className="mt-2">
            Questions? Call us at{" "}
            <a href={BUSINESS.phoneHref} className="font-semibold text-navy underline">
              {BUSINESS.phone}
            </a>
            .
          </p>
        </div>
      </div>
    </article>
  );
}
