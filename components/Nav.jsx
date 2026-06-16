"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BUSINESS } from "@/lib/constants";

const LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#service-area", label: "Service Area" },
  { href: "/#faq", label: "FAQ" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <Image src="/logo.png" alt="TX POSTS" width={40} height={40} priority className="h-10 w-10" />
          <span className="text-lg font-extrabold tracking-tight text-navy">
            TX<span className="text-red"> POSTS</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-semibold text-ink/70 transition-colors hover:text-navy"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={BUSINESS.phoneHref}
            className="text-sm font-bold text-navy transition-colors hover:text-red"
          >
            {BUSINESS.phone}
          </a>
          <Link
            href="/order"
            className="rounded-lg bg-red px-4 py-2 text-sm font-bold text-white shadow-sm transition-transform hover:scale-[1.03] hover:bg-red-dark"
          >
            Request Install
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-navy md:hidden"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            {open ? (
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="7" x2="21" y2="7" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="17" x2="21" y2="17" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-black/5 bg-white md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-semibold text-ink/80 hover:bg-cream"
              >
                {l.label}
              </Link>
            ))}
            <a
              href={BUSINESS.phoneHref}
              className="rounded-lg px-3 py-3 text-base font-bold text-navy hover:bg-cream"
            >
              Call {BUSINESS.phone}
            </a>
            <Link
              href="/order"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-lg bg-red px-3 py-3 text-center text-base font-bold text-white"
            >
              Request Install
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
