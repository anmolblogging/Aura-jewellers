"use client";

import { useEffect, useMemo, useState } from "react";
import { CircleLink } from "./CircleLink";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { CATEGORY_LABELS, NAV_CATEGORIES, PRODUCTS, SALON_INFO, enquireHref } from "@/lib/aura-data";

const LEFT = [
  { label: "The Vault", href: "/#vault" },
  { label: "Collections", href: "/showroom" },
  { label: "Our story", href: "/#about" },
];

const RIGHT = [
  { label: "Craft", href: "/#four-cs" },
  { label: "Gifting", href: "/#loved-by" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

/* Small spaced capitals; on hover they turn terracotta over a wavy gold
   underline, and the page you are on keeps a straight one. */
function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const current = !href.includes("#") && pathname === href;
  return (
    <CircleLink
      href={href}
      aria-current={current ? "page" : undefined}
      className={`py-2 text-[11px] font-medium uppercase leading-[1.3] tracking-[0.14em] underline-offset-[7px] transition-colors duration-300 hover:text-[var(--terracotta)] hover:underline hover:decoration-[var(--gold)] hover:decoration-wavy hover:decoration-[1.5px] ${
        current ? "text-[var(--terracotta)] underline decoration-[var(--gold)] decoration-1" : "text-[var(--ink)]"
      }`}
    >
      {children}
    </CircleLink>
  );
}

/**
 * Site header, as on Ruhani Sethia's site: a sticky band of cream paper with a
 * slight blur, an arched terracotta seal and the house name on the left, small
 * spaced capitals on the right, and a double gold rule underneath.
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen || searchOpen ? "hidden" : "";
  }, [menuOpen, searchOpen]);

  return (
    <>
      <header className="sticky inset-x-0 top-0 z-50 flex flex-col items-center bg-[#f2e8d5]/[0.86] text-[var(--ink)] backdrop-blur-[10px]">
        <div className="container-site gutter flex items-center justify-between gap-6 py-5 md:py-6 xl:py-7">
          {/* Seal and name, as on a letterhead */}
          <CircleLink href="/" aria-label="Fraser & Hawes, home" className="flex items-center gap-3 whitespace-nowrap">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-[20px_20px_4px_4px] bg-[var(--terracotta)] pt-1 font-deva text-[26px] leading-none text-[#f2e8d5]"
            >
              फ़
            </span>
            <span className="flex flex-col">
              <span className="font-serif-display text-[20px] leading-[1.2] sm:text-[23px]">Fraser &amp; Hawes</span>
              <span className="t-label mt-0.5 text-[9px] tracking-[0.22em] text-[var(--terracotta)]">Silversmiths since 1869</span>
            </span>
          </CircleLink>

          <div className="flex items-center gap-5 md:gap-6 xl:gap-9">
            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-6 xl:gap-9">
                {[...LEFT, ...RIGHT].map((l) => (
                  <li key={l.label}>
                    <NavLink href={l.href}>{l.label}</NavLink>
                  </li>
                ))}
                <li>
                  <a
                    href={enquireHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 text-[11px] font-medium uppercase leading-[1.3] tracking-[0.14em] text-[var(--terracotta)] underline-offset-[7px] hover:underline hover:decoration-[var(--gold)] hover:decoration-wavy hover:decoration-[1.5px]"
                  >
                    Say hello
                  </a>
                </li>
              </ul>
            </nav>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="cursor-pointer p-1 transition-colors duration-300 hover:text-[var(--terracotta)]"
            >
              <Search className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="cursor-pointer text-[11px] font-medium uppercase tracking-[0.14em] lg:hidden"
            >
              Menu
            </button>
          </div>
        </div>
        {/* Double gold rule */}
        <div className="h-[5px] w-full border-b-[3px] border-double border-[var(--gold)]" />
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
              <span className="whitespace-nowrap font-serif-display text-[19px] font-medium tracking-[0.24em] sm:text-[24px]">FRASER &amp; HAWES</span>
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
                  <CircleLink
                    href={l.href}
                    onTurn={() => setMenuOpen(false)}
                    className="block py-4 font-serif-display text-[36px] leading-tight"
                  >
                    {l.label}
                  </CircleLink>
                </motion.li>
              ))}
            </ul>

            <div className="gutter mt-10">
              <p className="t-label text-[var(--muted-2)]">The Vault Collection</p>
              <ul className="mt-4 grid grid-cols-2 gap-y-3 text-[15px]">
                {NAV_CATEGORIES.map((c) => (
                  <li key={c.label}>
                    <CircleLink href={c.href} onTurn={() => setMenuOpen(false)}>
                      {c.label}
                    </CircleLink>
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
                placeholder="Studs, halo ring, necklace set…"
                className="mt-3 block w-full bg-transparent font-serif-display text-[40px] leading-tight placeholder:text-[var(--muted-2)]/60 focus:outline-none md:text-[56px]"
              />
            </label>

            <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4 md:gap-x-8">
              {results.map((p) => (
                <li key={p.name}>
                  <CircleLink href={p.href} onTurn={onClose} className="group block">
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
                  </CircleLink>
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
