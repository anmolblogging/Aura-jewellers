"use client";

import { useState, FormEvent } from "react";
import { CircleLink } from "./CircleLink";
import { NAV_CATEGORIES, SALON_INFO, enquireHref } from "@/lib/aura-data";

const HOUSE = [
  { label: "About the house", href: "/#about" },
  { label: "The showroom", href: "/showroom" },
  { label: "Favourites", href: "/#vault" },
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
    <footer className="relative mt-auto overflow-hidden bg-[var(--terracotta)] text-[var(--ivory)]">
      <div className="container-site gutter pt-[var(--section)]">
        {/* The invitation */}
        <div>
          <div>
            <p className="max-w-[20ch] ital-display text-[clamp(36px,4.6vw,68px)] leading-[1.05]">
              Come and see the pieces in person, or ask us anything on WhatsApp.
            </p>
            <a
              href={enquireHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block font-serif-display text-[20px] underline decoration-[var(--gold-soft)] underline-offset-[6px] hover:decoration-[var(--ivory)]"
            >
              Write to us on WhatsApp
            </a>
          </div>
        </div>

        {/* Letters, links and the address */}
        <div className="mt-block grid gap-y-[var(--head-gap)] border-t border-[var(--ivory)]/25 pt-[var(--head-gap)] md:grid-cols-12 md:gap-x-[var(--grid-x)]">
          <div className="md:col-span-4">
            <p className="font-serif-display text-[24px]">Newsletter</p>
            <p className="mt-2 text-[15px] text-[var(--ivory)]/70">New collections and events, a few times a year.</p>
            {subscribed ? (
              <p className="mt-6 text-[14px] text-[var(--ivory)]/80">Thank you. We&apos;ll write soon.</p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 flex max-w-md items-stretch border border-[var(--ivory)]/45 focus-within:border-[var(--ivory)]">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address"
                  className="min-w-0 flex-1 bg-transparent px-4 py-3 text-[13px] placeholder:text-[var(--ivory)]/50 focus:outline-none"
                />
                <button type="submit" className="t-label cursor-pointer bg-[var(--ivory)] px-5 text-[var(--terracotta)] transition-colors hover:bg-[var(--gold-soft)]">
                  Subscribe
                </button>
              </form>
            )}
          </div>

          <div className="grid grid-cols-2 gap-grid sm:grid-cols-3 md:col-span-7 md:col-start-6">
            <div>
              <p className="t-label text-[var(--gold-soft)]">Jewellery</p>
              <ul className="mt-5 space-y-2.5 text-[15px]">
                {NAV_CATEGORIES.map((l) => (
                  <li key={l.label}>
                    <CircleLink href={l.href} className="text-[var(--ivory)]/85 hover:text-[var(--ivory)] hover:underline">
                      {l.label}
                    </CircleLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="t-label text-[var(--gold-soft)]">The house</p>
              <ul className="mt-5 space-y-2.5 text-[15px]">
                {HOUSE.map((l) => (
                  <li key={l.label}>
                    <CircleLink href={l.href} className="text-[var(--ivory)]/85 hover:text-[var(--ivory)] hover:underline">
                      {l.label}
                    </CircleLink>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="t-label text-[var(--gold-soft)]">Visit</p>
              <address className="mt-5 space-y-2.5 text-[15px] not-italic text-[var(--ivory)]/85">
                <p>
                  <a href={SALON_INFO.mapsHref} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {SALON_INFO.address}
                  </a>
                </p>
                <p>{SALON_INFO.hours}</p>
                <p>
                  <a href={SALON_INFO.phoneHref} className="hover:underline">{SALON_INFO.phone}</a>
                </p>
                <p>
                  <a href={SALON_INFO.emailHref} className="hover:underline">{SALON_INFO.email}</a>
                </p>
              </address>
            </div>
          </div>
        </div>
      </div>

      {/* The name, very large, in Devanagari */}
      <p aria-hidden="true" className="mt-block select-none whitespace-nowrap text-center font-deva text-[22vw] leading-[1.05] text-[var(--rose)] md:text-[17vw]">
        अंबर हाउस
      </p>

      <div className="container-site gutter">
        <div className="flex flex-col gap-4 border-t border-[var(--ivory)]/25 py-6 text-[13px] text-[var(--ivory)]/70 md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 Ambar House · Diamonds &amp; Gemstones.
          </p>
          <ul className="t-label flex gap-6 text-[var(--ivory)]/85">
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ivory)]">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
