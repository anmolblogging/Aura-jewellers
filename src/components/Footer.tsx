"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { NAV_CATEGORIES, SALON_INFO, enquireHref } from "@/lib/aura-data";

const HOUSE = [
  { label: "Collection", href: "/#collection" },
  { label: "Bridal edit", href: "/#bridal" },
  { label: "Craftsmanship", href: "/#craft" },
  { label: "How pricing works", href: "/#price-guide" },
  { label: "Visit us", href: "/contact" },
];

const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "WhatsApp", href: enquireHref() },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="mt-auto bg-[var(--espresso)] text-[var(--ivory)]">
      <div className="container-site gutter pb-10 pt-20 md:pt-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif-display text-[30px] leading-tight md:text-[38px]">
              New pieces, by letter.
            </p>
            {subscribed ? (
              <p className="mt-6 text-[14px] text-[var(--ivory)]/70">Thank you. We&apos;ll write when something new leaves the bench.</p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 flex max-w-md items-end gap-4 border-b border-[var(--ivory)]/35 focus-within:border-[var(--ivory)]">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address"
                  className="min-w-0 flex-1 bg-transparent py-3 text-[14px] font-light placeholder:text-[var(--ivory)]/40 focus:outline-none"
                />
                <button type="submit" className="t-label pb-3.5 text-[var(--gold-soft)] cursor-pointer">
                  Subscribe
                </button>
              </form>
            )}
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-6 md:col-start-7">
            <div>
              <p className="t-label text-[var(--ivory)]/45">Jewellery</p>
              <ul className="mt-5 space-y-3 text-[14px] font-light">
                {NAV_CATEGORIES.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-[var(--ivory)]/80 transition-colors hover:text-[var(--ivory)]">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="t-label text-[var(--ivory)]/45">The house</p>
              <ul className="mt-5 space-y-3 text-[14px] font-light">
                {HOUSE.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-[var(--ivory)]/80 transition-colors hover:text-[var(--ivory)]">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="t-label text-[var(--ivory)]/45">Contact</p>
              <address className="mt-5 space-y-3 text-[14px] font-light not-italic text-[var(--ivory)]/80">
                <p>
                  <a href={SALON_INFO.mapsHref} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ivory)]">
                    {SALON_INFO.address}
                  </a>
                </p>
                <p>
                  <a href={SALON_INFO.phoneHref} className="hover:text-[var(--ivory)]">{SALON_INFO.phone}</a>
                </p>
                <p>
                  <a href={SALON_INFO.emailHref} className="hover:text-[var(--ivory)]">{SALON_INFO.email}</a>
                </p>
              </address>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-[var(--ivory)]/15 pt-8 md:mt-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="font-serif-display text-[34px] font-medium leading-none tracking-[0.22em] text-[var(--gold)] sm:text-[48px] md:text-[64px] lg:text-[76px]">
              AMBAR HOUSE
            </p>
            <div className="flex flex-col gap-4 text-[12px] text-[var(--ivory)]/50 md:items-end">
              <ul className="t-label flex gap-6 text-[var(--ivory)]/70">
                {SOCIAL.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ivory)]">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p>© 2026 Ambar House · 22K gold, hallmarked</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
