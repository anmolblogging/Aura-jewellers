"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { CATEGORY_LABELS, NAV_CATEGORIES, PRODUCTS, SALON_INFO, enquireHref } from "@/lib/aura-data";

const LEFT = [
  { label: "Collection", href: "/#collection" },
  { label: "Bridal", href: "/#bridal" },
  { label: "Showroom", href: "/#shop" },
];

const RIGHT = [
  { label: "Craft", href: "/#craft" },
  { label: "Pricing", href: "/#price-guide" },
  { label: "Visit", href: "/contact" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group relative py-2">
      {children}
      <span className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:origin-left group-hover:scale-x-100" />
    </Link>
  );
}

/**
 * Site header. With `overlay`, it sits transparent over the hero photograph
 * and settles onto ivory once the page scrolls.
 */
export function Navbar({ overlay = false }: { overlay?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || searchOpen ? "hidden" : "";
  }, [menuOpen, searchOpen]);

  const clear = overlay && !scrolled && !menuOpen;

  return (
    <>
      <header
        className={`${overlay ? "fixed" : "sticky"} inset-x-0 top-0 z-50 transition-[background-color,color,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          clear
            ? "border-b border-transparent bg-transparent text-[var(--ivory)]"
            : "border-b border-[var(--border)] bg-[var(--ivory)] text-[var(--ink)]"
        }`}
      >
        <div className="container-site gutter grid h-[72px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center md:h-[84px]">
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="t-label flex gap-9">
              {LEFT.map((l) => (
                <li key={l.label}>
                  <NavLink href={l.href}>{l.label}</NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
            className="justify-self-start p-1 lg:hidden cursor-pointer"
          >
            <Search className="h-[17px] w-[17px]" strokeWidth={1.5} />
          </button>

          <Link
            href="/"
            aria-label="Ambar House, home"
            className="whitespace-nowrap font-serif-display text-[19px] font-medium leading-none tracking-[0.24em] pl-[0.24em] sm:text-[24px] md:text-[28px]"
          >
            AMBAR HOUSE
          </Link>

          <div className="flex items-center justify-end gap-9">
            <nav aria-label="Secondary" className="hidden lg:block">
              <ul className="t-label flex gap-9">
                {RIGHT.map((l) => (
                  <li key={l.label}>
                    <NavLink href={l.href}>{l.label}</NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="hidden p-1 lg:block cursor-pointer"
            >
              <Search className="h-[17px] w-[17px]" strokeWidth={1.5} />
            </button>
            <button type="button" onClick={() => setMenuOpen(true)} className="t-label lg:hidden cursor-pointer">
              Menu
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-[var(--ivory)] text-[var(--ink)] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="gutter flex h-[72px] shrink-0 items-center justify-between">
              <span className="whitespace-nowrap font-serif-display text-[19px] font-medium tracking-[0.24em] sm:text-[24px]">AMBAR HOUSE</span>
              <button type="button" onClick={() => setMenuOpen(false)} className="t-label cursor-pointer">
                Close
              </button>
            </div>

            <ul className="gutter mt-6">
              {[...LEFT, ...RIGHT].map((l, i) => (
                <motion.li
                  key={l.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.25 + i * 0.05, ease: EASE }}
                  className="border-b border-[var(--border)]"
                >
                  <Link
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-4 font-serif-display text-[36px] leading-tight"
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>

            <div className="gutter mt-10">
              <p className="t-label text-[var(--muted-2)]">Jewellery</p>
              <ul className="mt-4 grid grid-cols-2 gap-y-3 text-[15px]">
                {NAV_CATEGORIES.map((c) => (
                  <li key={c.label}>
                    <Link href={c.href} onClick={() => setMenuOpen(false)}>
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="gutter mt-auto space-y-5 pb-10 pt-12">
              <a href={enquireHref()} target="_blank" rel="noopener noreferrer" className="btn-solid w-full">
                Enquire on WhatsApp
              </a>
              <a href={SALON_INFO.phoneHref} className="block text-center text-[14px] text-[var(--muted)]">
                {SALON_INFO.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter((p) =>
      `${p.name} ${p.note} ${CATEGORY_LABELS[p.category]}`.toLowerCase().includes(q),
    ).slice(0, 8);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] overflow-y-auto bg-[var(--ivory)] text-[var(--ink)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          <div className="container-site gutter py-8">
            <div className="flex justify-end">
              <button type="button" onClick={onClose} aria-label="Close search" className="p-2 cursor-pointer">
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <label className="mt-10 block border-b border-[var(--ink)] pb-4">
              <span className="t-label text-[var(--muted-2)]">Search the collection</span>
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jhumka, emerald, haar…"
                className="mt-3 block w-full bg-transparent font-serif-display text-[40px] leading-tight placeholder:text-[var(--muted-2)]/60 focus:outline-none md:text-[56px]"
              />
            </label>

            <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4 md:gap-x-8">
              {results.map((p) => (
                <li key={p.name}>
                  <a href={enquireHref(p.name)} target="_blank" rel="noopener noreferrer" className="group block">
                    <div className="relative aspect-[4/5] overflow-hidden bg-[var(--champagne)]">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        sizes="(min-width: 768px) 25vw, 50vw"
                        className="object-cover transition-transform duration-1000 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-3 font-serif-display text-[19px] leading-snug">{p.name}</p>
                    <p className="mt-1 text-[13px] text-[var(--muted-2)]">Price on request</p>
                  </a>
                </li>
              ))}
            </ul>
            {results.length === 0 && (
              <p className="t-body">Nothing by that name. Describe it to us on WhatsApp and we will look.</p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
