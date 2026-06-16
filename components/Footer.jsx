import Link from "next/link";
import Image from "next/image";
import { BUSINESS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="TX POSTS" width={44} height={44} className="h-11 w-11" />
            <span className="text-xl font-extrabold tracking-tight">
              TX<span className="text-red"> POSTS</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
            Professional real estate sign post installation serving Tarrant County and the
            greater Dallas–Fort Worth area for over 18 years.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white/90">Services</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><Link href="/#services" className="hover:text-white">Post Installation</Link></li>
            <li><Link href="/#services" className="hover:text-white">Post Removal</Link></li>
            <li><Link href="/#pricing" className="hover:text-white">Sign Storage</Link></li>
            <li><Link href="/#pricing" className="hover:text-white">Rush Service</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white/90">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>
              <a href={BUSINESS.phoneHref} className="font-semibold text-white hover:text-red">
                {BUSINESS.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${BUSINESS.email}`} className="hover:text-white">{BUSINESS.email}</a>
            </li>
            <li>Tarrant County, Texas</li>
            <li className="pt-2">
              <Link
                href="/order"
                className="inline-block rounded-lg bg-red px-4 py-2 text-sm font-bold text-white hover:bg-red-dark"
              >
                Request Installation
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/60 sm:flex-row sm:px-6">
          <p>© 2026 TX POSTS. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
