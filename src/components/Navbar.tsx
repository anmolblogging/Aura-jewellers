"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, MessageCircle, Phone, Search, X } from "lucide-react";
import { NAV_CATEGORIES, PRODUCTS, SALON_INFO, enquireHref } from "@/lib/aura-data";

const NAV = [
  { label: "Collection", href: "/#categories", children: NAV_CATEGORIES },
  { label: "Shop", href: "/#shop" },
  { label: "Price guide", href: "/#price-guide" },
  { label: "Visit", href: "/contact" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen || searchOpen ? "hidden" : "";
  }, [drawerOpen, searchOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? "bg-[var(--bg)]/92 text-[var(--ink)] shadow-[0_1px_0_var(--border)] backdrop-blur-md"
            : "bg-[var(--bg-deep)] text-[var(--on-deep)]"
        }`}
      >
        <div className="mx-auto grid h-[72px] max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-5 md:px-10">
          {/* Left: navigation */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="lg:hidden -ml-1.5 p-1.5"
            >
              <Menu className="h-5 w-5" />
            </button>
            <nav className="hidden lg:block">
              <ul className="flex items-center gap-9 text-[13px] tracking-[0.06em]">
                {NAV.map((item) => (
                  <li key={item.label} className="group relative">
                    <Link
                      href={item.href}
                      className="flex items-center gap-1 py-6 opacity-85 transition-opacity hover:opacity-100"
                    >
                      {item.label}
                      {item.children && (
                        <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" />
                      )}
                    </Link>
                    {item.children && (
                      <div className="invisible absolute left-0 top-full z-50 w-[420px] translate-y-2 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                        <div className="grid grid-cols-2 gap-1 bg-[var(--bg)] p-4 text-[var(--ink)] shadow-[0_30px_60px_-30px_rgba(15,46,44,0.6)]">
                          {item.children.map((child) => (
                            <Link
                              key={child.label}
                              href={child.href}
                              className="px-4 py-3 font-serif-display text-[17px] transition-colors hover:bg-[var(--bg-soft)] hover:text-[var(--accent)]"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Centre: wordmark */}
          <Link href="/" className="font-serif-display text-[28px] leading-none tracking-[0.28em] pl-[0.28em] md:text-[32px]">
            AURA
          </Link>

          {/* Right: actions */}
          <div className="flex items-center justify-end gap-3 md:gap-5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search jewellery"
              className="p-1.5 opacity-85 transition-opacity hover:opacity-100 cursor-pointer"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>
            <a
              href={enquireHref()}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden items-center gap-2 rounded-full border px-4 py-2 text-[12px] tracking-[0.08em] transition-colors sm:inline-flex ${
                scrolled
                  ? "border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                  : "border-[var(--gold-soft)]/60 text-[var(--gold-soft)] hover:bg-[var(--gold-soft)] hover:text-[var(--bg-deep)]"
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" /> Ask a price
            </a>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-[var(--scrim)] lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.45, ease: EASE }}
              className="fixed inset-y-0 left-0 z-[61] flex w-[86vw] max-w-sm flex-col overflow-y-auto bg-[var(--bg-deep)] px-6 py-6 text-[var(--on-deep)] lg:hidden"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif-display text-2xl tracking-[0.28em]">AURA</span>
                <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close menu" className="p-1.5">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ul className="mt-10 space-y-1">
                {NAV.filter((n) => !n.children).map((n) => (
                  <li key={n.label}>
                    <Link href={n.href} onClick={() => setDrawerOpen(false)} className="block py-2 font-serif-display text-[30px]">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="eyebrow mt-10 mb-4 !text-[var(--gold-soft)]">Collection</p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
                {NAV_CATEGORIES.map((c) => (
                  <li key={c.label}>
                    <Link href={c.href} onClick={() => setDrawerOpen(false)} className="font-accent text-[19px] text-[var(--on-deep)]/80">
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-auto space-y-4 pt-10">
                <a
                  href={enquireHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 bg-[var(--gold-soft)] py-3.5 text-[12px] uppercase tracking-[0.18em] text-[var(--bg-deep)]"
                >
                  <MessageCircle className="h-4 w-4" /> Ask a price on WhatsApp
                </a>
                <a href={SALON_INFO.phoneHref} className="flex items-center justify-center gap-2 text-[13px] text-[var(--on-deep)]/70">
                  <Phone className="h-3.5 w-3.5" /> {SALON_INFO.phone}
                </a>
              </div>
            </motion.aside>
          </>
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
    return PRODUCTS.filter((p) => `${p.name} ${p.note} ${p.category}`.toLowerCase().includes(q)).slice(0, 8);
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
          className="fixed inset-0 z-[70] overflow-y-auto bg-[var(--bg)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-label="Search jewellery"
        >
          <div className="mx-auto max-w-5xl px-5 py-8 md:px-10">
            <div className="flex justify-end">
              <button type="button" onClick={onClose} aria-label="Close search" className="p-2 cursor-pointer">
                <X className="h-6 w-6" />
              </button>
            </div>

            <label className="mt-6 flex items-center gap-4 border-b border-[var(--ink)] pb-3">
              <Search className="h-6 w-6 text-[var(--muted)]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Try “jhumka”, “emerald” or “haar”"
                className="w-full bg-transparent font-serif-display text-3xl placeholder:text-[var(--muted-2)] focus:outline-none md:text-4xl"
              />
            </label>

            <p className="eyebrow mt-10 mb-6">{query ? `${results.length} found` : "A few to start with"}</p>

            <ul className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-4">
              {results.map((p) => (
                <li key={p.name}>
                  <a href={enquireHref(p.name)} target="_blank" rel="noopener noreferrer" className="group block">
                    <div className="relative aspect-[4/5] overflow-hidden bg-[var(--bg-warm)]">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        sizes="(min-width: 768px) 25vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-3 font-serif-display text-[16px] leading-snug">{p.name}</p>
                    <p className="mt-1 font-accent text-[15px] text-[var(--accent)]">Ask price</p>
                  </a>
                </li>
              ))}
            </ul>
            {results.length === 0 && (
              <p className="text-[15px] text-[var(--muted)]">
                Nothing by that name yet. Describe it to us on WhatsApp and we will look.
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
