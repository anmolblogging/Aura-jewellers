"use client";

import { useEffect, useMemo, useState } from "react";
import { CircleLink } from "./CircleLink";
import { Wordmark } from "./diamond/Ornaments";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { SALON_INFO, enquireHref } from "@/lib/aura-data";
import { DIAMOND_PIECES, pieceImage, pieceSubject } from "@/lib/diamond-data";

/* Shown before anything is typed: a ring, earrings, a pendant and a ring with colour */
const FEATURED = ["1H2A0782", "1H2A0410", "1H2A0316", "1H2A0846"]
  .map((c) => DIAMOND_PIECES.find((p) => p.code === c))
  .filter((p) => p !== undefined);

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/#shop" },
  { label: "Diamond Guide", href: "/#four-cs" },
  { label: "About Us", href: "/#about" },
  { label: "Contact", href: "/contact" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

/* Spaced capitals; the page you are on is gold with a short gold rule under it,
   and the rule draws in under the others on hover. */
function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const current = !href.includes("#") && pathname === href;
  return (
    <CircleLink
      href={href}
      aria-current={current ? "page" : undefined}
      className={`group relative py-2 text-[12px] font-medium uppercase leading-[1.3] tracking-[0.12em] transition-colors duration-300 hover:text-[var(--gold)] ${
        current ? "text-[var(--gold)]" : "text-[var(--ink)]"
      }`}
    >
      {children}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 h-px bg-[var(--gold)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          current ? "scale-x-100" : "origin-right scale-x-0 group-hover:origin-left group-hover:scale-x-100"
        }`}
      />
    </CircleLink>
  );
}

/**
 * Site header for Ambar House Diamonds & Gemstones: a sticky band of warm cream
 * with the lotus wordmark on the left, spaced capitals and search on the right,
 * and a fine gold rule underneath, under a slim emerald strip linking to the
 * gold house. 124px tall from xl up (PageRail hangs from it).
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen || searchOpen ? "hidden" : "";
  }, [menuOpen, searchOpen]);

  return (
    <>
      <header className="sticky inset-x-0 top-0 z-50 border-b border-[var(--gold)]/40 bg-[var(--ivory)]/90 text-[var(--ink)] backdrop-blur-[10px]">
        {/* The sister house: this is the diamond house; the gold house has its own site */}
        <div className="h-8 bg-[var(--emerald)] text-[var(--ivory)]">
          <div className="container-wide gutter flex h-full items-center justify-center gap-3 text-[10.5px] font-medium uppercase tracking-[0.2em] sm:justify-between">
            <span className="hidden sm:inline">The diamond house of Ambar House</span>
            <a href="https://ambarhouse.com" target="_blank" rel="noopener noreferrer" className="text-[var(--gold-soft)] transition-colors hover:text-[var(--ivory)]">
              Visit Ambar House 22K Gold ↗
            </a>
          </div>
        </div>
        <div className="container-wide gutter flex h-[76px] items-center justify-between gap-6 md:h-[84px] xl:h-[91px]">
          <CircleLink href="/" aria-label="Ambar House Diamonds & Gemstones, home" className="whitespace-nowrap">
            <Wordmark />
          </CircleLink>

          <div className="flex items-center gap-6 xl:gap-10">
            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-9 xl:gap-12">
                {LINKS.map((l) => (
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
              className="cursor-pointer p-1 text-[var(--ink)] transition-colors duration-300 hover:text-[var(--gold)] lg:ml-6"
            >
              <Search className="h-5 w-5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="cursor-pointer text-[12px] font-medium uppercase tracking-[0.12em] lg:hidden"
            >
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
              <Wordmark />
              <button type="button" onClick={() => setMenuOpen(false)} className="t-label cursor-pointer">
                Close
              </button>
            </div>

            <ul className="gutter mt-6">
              {LINKS.map((l, i) => (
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
    if (!q) return FEATURED;
    return DIAMOND_PIECES.filter((p) =>
      `${p.name} ${p.category} ${p.colour ? "coloured stones" : ""} diamond ${p.code}`.toLowerCase().includes(q),
    ).slice(0, 12);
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
                placeholder="Halo ring, studs, pendant…"
                className="mt-3 block w-full bg-transparent font-serif-display text-[40px] leading-tight placeholder:text-[var(--muted-2)]/60 focus:outline-none md:text-[56px]"
              />
            </label>

            <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4 md:gap-x-8">
              {results.map((p) => (
                <li key={p.code}>
                  <a href={enquireHref(pieceSubject(p))} target="_blank" rel="noopener noreferrer" className="group block">
                    <div className="relative aspect-[4/5] overflow-hidden bg-[var(--champagne)]">
                      <Image
                        src={pieceImage(p)}
                        alt={p.name}
                        fill
                        sizes="(min-width: 768px) 25vw, 50vw"
                        className="object-cover transition-transform duration-1000 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-3 font-serif-display text-[19px] leading-snug">{p.name}</p>
                    <p className="mt-1 text-[13px] text-[var(--muted-2)]">{p.colour ? "Diamonds & coloured stones" : "Diamonds"} · Ask on WhatsApp</p>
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
