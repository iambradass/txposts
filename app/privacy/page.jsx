import { BUSINESS } from "@/lib/constants";

export const metadata = {
  title: "Privacy Policy",
  description: "How TX POSTS collects, uses, and protects your information.",
};

export default function Privacy() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Privacy Policy</h1>
      <p className="mt-3 text-sm text-ink/50">Last updated: June 15, 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink/75">
        <p>
          TX POSTS (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) respects your privacy. This policy
          explains what information we collect when you request service and how we use it.
        </p>

        <div>
          <h2 className="text-lg font-bold text-navy">Information we collect</h2>
          <p className="mt-2">
            When you submit an installation, removal, or service request, we collect your name, phone
            number, email address, brokerage (optional), and the property and service details you provide.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-navy">How we use your information</h2>
          <p className="mt-2">
            We use your information to schedule and complete your requested service, communicate with you
            about your job, and send your monthly invoice. We do not sell your information.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-navy">Text messaging</h2>
          <p className="mt-2">
            By submitting a request and providing consent, you agree to receive service-related text
            messages (such as scheduling confirmations and on-the-way notifications) at the number you
            provide. Message and data rates may apply. You can opt out at any time by replying STOP.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-navy">Contact</h2>
          <p className="mt-2">
            Questions about this policy? Call us at{" "}
            <a href={BUSINESS.phoneHref} className="font-semibold text-navy underline">
              {BUSINESS.phone}
            </a>{" "}
            or email{" "}
            <a href={`mailto:${BUSINESS.email}`} className="font-semibold text-navy underline">
              {BUSINESS.email}
            </a>
            .
          </p>
        </div>
      </div>
    </article>
  );
}
