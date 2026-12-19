"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NAV_CATEGORIES, SALON_INFO, enquireHref } from "@/lib/aura-data";
import { Mandala } from "./home/Ornaments";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z" />
    </svg>
  );
}

const COLUMNS = [
  { title: "Collection", links: NAV_CATEGORIES },
  {
    title: "Aura",
    links: [
      { label: "Shop all", href: "/#shop" },
      { label: "Bridal edit", href: "/#shop-haars" },
      { label: "How we price", href: "/#price-guide" },
      { label: "Visit us", href: "/contact" },
    ],
  },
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
    <footer className="relative mt-auto overflow-hidden bg-[var(--bg-deep)] text-[var(--on-deep)]">
      <Mandala className="pointer-events-none absolute -bottom-64 -left-40 h-[620px] w-[620px] text-[var(--gold)]/10" />

      <div className="relative mx-auto max-w-[1440px] px-5 pt-16 md:px-10 md:pt-20">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
          <div>
            <p className="font-accent text-[26px] leading-snug text-[var(--gold-soft)] md:text-[30px]">
              Handcrafted 22K gold,<br />priced honestly on the day.
            </p>
            <ul className="mt-8 space-y-2 text-[14px] font-light text-[var(--on-deep)]/70">
              <li>
                <a href={SALON_INFO.mapsHref} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold-soft)]">
                  {SALON_INFO.address}
                </a>
              </li>
              <li>
                <a href={SALON_INFO.phoneHref} className="hover:text-[var(--gold-soft)]">{SALON_INFO.phone}</a>
              </li>
              <li>
                <a href={SALON_INFO.emailHref} className="hover:text-[var(--gold-soft)]">{SALON_INFO.email}</a>
              </li>
            </ul>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="eyebrow !text-[var(--gold-soft)]">{col.title}</h3>
              <ul className="mt-6 space-y-3 text-[15px] font-light text-[var(--on-deep)]/75">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="transition-colors hover:text-[var(--gold-soft)]">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="eyebrow !text-[var(--gold-soft)]">New pieces, first</h3>
            <p className="mt-6 text-[14px] font-light leading-relaxed text-[var(--on-deep)]/70">
              One short letter when a new design leaves the bench. Nothing else.
            </p>
            {subscribed ? (
              <p className="mt-6 font-accent text-[18px] text-[var(--gold-soft)]">Thank you, you are on the list.</p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 flex border-b border-[var(--gold-soft)]/50 focus-within:border-[var(--gold-soft)]">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Email address"
                  className="flex-1 bg-transparent py-3 text-[14px] placeholder:text-[var(--on-deep)]/40 focus:outline-none"
                />
                <button type="submit" aria-label="Subscribe" className="px-2 text-[var(--gold-soft)] cursor-pointer">
                  <ArrowRight className="h-5 w-5" />
                </button>
              </form>
            )}
            <div className="mt-8 flex gap-3">
              {[
                { label: "Instagram", href: "https://www.instagram.com/", Icon: InstagramIcon },
                { label: "Facebook", href: "https://www.facebook.com/", Icon: FacebookIcon },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--gold)]/40 text-[var(--gold-soft)] transition-colors hover:bg-[var(--gold-soft)] hover:text-[var(--bg-deep)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
              <a
                href={enquireHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 items-center rounded-full border border-[var(--gold)]/40 px-4 text-[12px] tracking-[0.08em] text-[var(--gold-soft)] transition-colors hover:bg-[var(--gold-soft)] hover:text-[var(--bg-deep)]"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Oversized wordmark */}
        <p
          aria-hidden="true"
          className="mt-16 select-none text-center font-serif-display text-[27vw] leading-[0.78] tracking-[0.08em] text-[var(--gold-soft)]/[0.08] lg:text-[22vw]"
        >
          AURA
        </p>

        <div className="flex flex-col gap-3 border-t border-[var(--gold)]/20 py-6 text-[12px] text-[var(--on-deep)]/50 md:flex-row md:justify-between">
          <p>© 2026 Aura Fine Jewellery</p>
          <p>Every piece 22K gold and hallmarked</p>
        </div>
      </div>
    </footer>
  );
}
