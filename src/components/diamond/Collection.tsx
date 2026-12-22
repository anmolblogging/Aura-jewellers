"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { enquireHref } from "@/lib/aura-data";
import { DIAMOND_CATEGORIES, DIAMOND_PIECES, pieceImage, pieceSubject, type DiamondCategory, type DiamondPiece } from "@/lib/diamond-data";
import { TextRise } from "../home/Motion";
import { GemRule } from "./Ornaments";

type Filter = "all" | DiamondCategory;
const PAGE = 12;
const EASE = [0.22, 1, 0.36, 1] as const;

const stones = (p: DiamondPiece) => (p.colour ? "Diamonds & coloured stones" : "Diamonds");

/* "All pieces" is a sampler: the first piece of each kind. Each kind's own tab shows every piece. */
const SAMPLER = DIAMOND_CATEGORIES.map((c) => DIAMOND_PIECES.find((p) => p.category === c.id)).filter((p): p is DiamondPiece => Boolean(p));

/**
 * The collection: every piece from the shoot, filtered by kind. A piece opens
 * large over the page, with its photo code and a WhatsApp enquiry. Links to
 * #shop-rings, #shop-earrings or #shop-necklaces open the matching filter.
 */
export function Collection() {
  const [filter, setFilter] = useState<Filter>("all");
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState<number | null>(null);

  const items = useMemo(() => (filter === "all" ? SAMPLER : DIAMOND_PIECES.filter((p) => p.category === filter)), [filter]);

  // Follow #shop-rings and the like, from the cards above or the footer
  useEffect(() => {
    const fromHash = () => {
      const id = location.hash.replace("#shop-", "");
      if (DIAMOND_CATEGORIES.some((c) => c.id === id)) {
        setFilter(id as DiamondCategory);
        setShown(PAGE);
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const choose = (f: Filter) => {
    setFilter(f);
    setShown(PAGE);
  };

  const step = useCallback((by: number) => setOpen((i) => (i === null ? i : (i + by + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  const tabs: { id: Filter; label: string; count?: number }[] = [
    { id: "all", label: "All pieces" },
    ...DIAMOND_CATEGORIES.map((c) => ({ id: c.id as Filter, label: c.label, count: DIAMOND_PIECES.filter((p) => p.category === c.id).length })),
  ];

  const current = open === null ? null : items[open];

  return (
    <section id="shop" className="relative scroll-mt-24 py-14 md:py-20">
      {DIAMOND_CATEGORIES.map((c) => (
        <span key={c.id} id={`shop-${c.id}`} className="absolute top-0 scroll-mt-24" aria-hidden="true" />
      ))}

      <div className="container-wide gutter">
        <TextRise className="text-center">
          <GemRule />
          <h2 className="mt-4 font-serif-display text-[clamp(36px,4vw,56px)] font-medium leading-none text-[var(--emerald)]">The Collection</h2>
          <p className="mx-auto mt-4 max-w-[56ch] text-[16px] leading-[1.6] text-[var(--ink)]/85">
            Every piece is available to order. Open one to see it closer, and ask us for the details on WhatsApp.
          </p>
        </TextRise>

        <div role="tablist" aria-label="Filter the collection" className="mt-9 flex flex-wrap justify-center gap-2 md:mt-10">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={filter === t.id}
              onClick={() => choose(t.id)}
              className={`h-10 cursor-pointer border px-5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${
                filter === t.id
                  ? "border-[var(--emerald)] bg-[var(--emerald)] text-[var(--ivory)]"
                  : "border-[var(--gold)]/60 text-[var(--ink)] hover:border-[var(--emerald)] hover:text-[var(--emerald)]"
              }`}
            >
              {t.label} {t.count !== undefined && <span className="ml-1 opacity-60">{t.count}</span>}
            </button>
          ))}
        </div>

        {/* A row with fewer pieces than columns (the three necklaces, a last row) sits in the centre */}
        <ul className="mt-10 flex flex-wrap justify-center gap-x-4 gap-y-10 md:gap-x-6">
          {items.slice(0, shown).map((p, i) => (
            <li key={p.code} className="w-[calc((100%-1rem)/2)] md:w-[calc((100%-3rem)/3)] lg:w-[calc((100%-4.5rem)/4)]">
              <button type="button" onClick={() => setOpen(i)} className="group block w-full cursor-pointer text-left" aria-label={`View ${p.name}`}>
                <div className="relative aspect-[4/5] overflow-hidden bg-[var(--champagne)]">
                  <Image
                    src={pieceImage(p)}
                    alt={p.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />
                  <span className="absolute inset-x-3 bottom-3 translate-y-2 bg-[var(--ivory)]/95 py-2.5 text-center text-[10.5px] font-medium uppercase tracking-[0.18em] text-[var(--emerald)] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    View piece
                  </span>
                </div>
                <p className="mt-4 font-serif-display text-[21px] font-semibold leading-tight text-[var(--ink)]">{p.name}</p>
                <p className="mt-1 text-[13px] text-[var(--muted)]">{stones(p)}</p>
              </button>
            </li>
          ))}
        </ul>

        {filter === "all" && (
          <div className="mt-12 flex flex-col items-center gap-5 text-center">
            <p className="text-[15px] text-[var(--muted)]">A piece of each kind. Choose one to see the whole collection.</p>
            <div className="flex flex-wrap justify-center gap-3">
              {DIAMOND_CATEGORIES.map((c) => (
                <button key={c.id} type="button" onClick={() => choose(c.id)} className="btn-outline cursor-pointer">
                  All {c.label.toLowerCase()} ({DIAMOND_PIECES.filter((p) => p.category === c.id).length})
                </button>
              ))}
            </div>
          </div>
        )}

        {shown < items.length && (
          <div className="mt-12 flex flex-col items-center gap-3">
            <button type="button" onClick={() => setShown((n) => n + PAGE)} className="btn-outline cursor-pointer">
              Show more pieces
            </button>
            <p className="text-[13px] text-[var(--muted)]">
              Showing {Math.min(shown, items.length)} of {items.length}
            </p>
          </div>
        )}
      </div>

      {/* A piece, large */}
      <AnimatePresence>
        {current && (
          <motion.div
            key="piece"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[var(--espresso)]/70 p-4 backdrop-blur-[3px] md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={current.name}
          >
            <motion.div
              className="relative grid max-h-full w-full max-w-[1040px] overflow-y-auto bg-[var(--ivory)] md:grid-cols-[1.1fr_1fr]"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/5] bg-[var(--champagne)]">
                <Image key={current.code} src={pieceImage(current)} alt={current.name} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover" />
              </div>

              <div className="flex flex-col p-7 md:p-10">
                <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="cursor-pointer self-end p-1 text-[var(--ink)] hover:text-[var(--gold)]">
                  <X className="h-5 w-5" strokeWidth={1.4} />
                </button>
                <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--gold)]">
                  {DIAMOND_CATEGORIES.find((c) => c.id === current.category)?.label}
                </p>
                <h3 className="mt-3 font-serif-display text-[clamp(32px,3.2vw,44px)] font-medium leading-[1.05] text-[var(--emerald)]">{current.name}</h3>
                <dl className="mt-6 space-y-3 border-y border-[var(--gold)]/40 py-5 text-[14px]">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[var(--muted)]">Set with</dt>
                    <dd className="text-right text-[var(--ink)]">{stones(current)}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[var(--muted)]">Reference</dt>
                    <dd className="text-[var(--ink)]">{current.code}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[var(--muted)]">Price</dt>
                    <dd className="text-[var(--ink)]">On request</dd>
                  </div>
                </dl>
                <p className="mt-5 text-[15px] leading-[1.6] text-[var(--ink)]/80">
                  Ask us for the diamond details, the metal and the price, or to see it in person at the salon.
                </p>
                <a href={enquireHref(pieceSubject(current))} target="_blank" rel="noopener noreferrer" className="btn-solid mt-7 w-full">
                  Ask about this piece on WhatsApp
                </a>

                <div className="mt-auto flex items-center justify-between pt-8 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink)]">
                  <button type="button" onClick={() => step(-1)} className="flex cursor-pointer items-center gap-2 hover:text-[var(--gold)]">
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.4} /> Previous
                  </button>
                  <span className="text-[var(--muted)]">
                    {(open ?? 0) + 1} / {items.length}
                  </span>
                  <button type="button" onClick={() => step(1)} className="flex cursor-pointer items-center gap-2 hover:text-[var(--gold)]">
                    Next <ArrowRight className="h-4 w-4" strokeWidth={1.4} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
