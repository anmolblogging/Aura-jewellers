"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { SALON_INFO } from "@/lib/aura-data";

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
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]">
      <div className="mx-auto max-w-[1440px] px-5 py-10 md:px-10 md:py-12">
        {/* Top Row: Brand + Newsletter */}
        <div className="grid grid-cols-1 gap-10 border-b border-[var(--border)] pb-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-block font-serif-display text-lg tracking-[0.32em] uppercase text-[var(--ink)]"
            >
              AURA
            </Link>
            <p className="max-w-sm text-[14px] leading-relaxed text-[var(--muted)]">
              Fine jewellery and independent watches, drawn and made by hand in
              Dubai since 2011.
            </p>
          </div>

          <div className="lg:col-span-7 lg:pl-12">
            <p className="text-[14px] text-[var(--ink)]">
              Letters from the workshop, four times a year.
            </p>
            {subscribed ? (
              <p className="mt-4 text-[13px] text-[var(--accent)]">
                Thank you. You are on the list for our next workshop letter.
              </p>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-4 flex flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Email address"
                  className="flex-1 border border-[var(--border-strong)] bg-transparent px-4 py-3 text-[13px] text-[var(--ink)] placeholder:text-[var(--muted-2)] focus:border-[var(--ink)] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-6 py-3 text-[13px] tracking-[0.03em] transition-opacity hover:opacity-85 cursor-pointer"
                  style={{
                    backgroundColor: "var(--ink)",
                    color: "var(--bg)",
                  }}
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-2 gap-10 py-8 sm:grid-cols-3 lg:grid-cols-12">
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[12px] uppercase tracking-[0.14em] text-[var(--muted-2)]">
              Shop
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[var(--muted)]">
              <li>
                <Link href="/#new-in" className="hover:text-[var(--ink)] transition-colors">
                  Rings
                </Link>
              </li>
              <li>
                <Link href="/#new-in" className="hover:text-[var(--ink)] transition-colors">
                  Necklaces
                </Link>
              </li>
              <li>
                <Link href="/#new-in" className="hover:text-[var(--ink)] transition-colors">
                  Earrings
                </Link>
              </li>
              <li>
                <Link href="/#collections" className="hover:text-[var(--ink)] transition-colors">
                  Bracelets
                </Link>
              </li>
              <li>
                <Link href="/#watches" className="hover:text-[var(--ink)] transition-colors">
                  Watches
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[12px] uppercase tracking-[0.14em] text-[var(--muted-2)]">
              House
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[var(--muted)]">
              <li>
                <Link href="/#collections" className="hover:text-[var(--ink)] transition-colors">
                  Collections
                </Link>
              </li>
              <li>
                <Link href="/#craftsmanship" className="hover:text-[var(--ink)] transition-colors">
                  Craftsmanship
                </Link>
              </li>
              <li>
                <Link href="/#journal" className="hover:text-[var(--ink)] transition-colors">
                  Journal
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--ink)] transition-colors">
                  Visit the salon
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1 lg:col-span-6 space-y-3">
            <h3 className="text-[12px] uppercase tracking-[0.14em] text-[var(--muted-2)]">
              Client care
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[var(--muted)]">
              <li>
                <Link href="/contact" className="hover:text-[var(--ink)] transition-colors">
                  Book a viewing
                </Link>
              </li>
              <li>
                <a
                  href={SALON_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--ink)] transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={SALON_INFO.emailHref}
                  className="hover:text-[var(--ink)] transition-colors"
                >
                  {SALON_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={SALON_INFO.phoneHref}
                  className="hover:text-[var(--ink)] transition-colors"
                >
                  {SALON_INFO.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal + Social */}
        <div className="flex flex-col gap-4 border-t border-[var(--border)] pt-8 text-[12px] text-[var(--muted-2)] md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 Aura Fine Jewellery LLC. Gold is 18 karat and hallmarked in
            Dubai. Diamonds from 0.30 ct carry a GIA certificate.
          </p>
          <div className="flex items-center gap-6 shrink-0">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)] transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://www.pinterest.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)] transition-colors"
            >
              Pinterest
            </a>
            <a
              href={SALON_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)] transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
