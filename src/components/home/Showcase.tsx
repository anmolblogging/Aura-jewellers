"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CATEGORY_INDEX, CATEGORY_LABELS, PRODUCTS, type Category } from "@/lib/aura-data";
import { ProductCard } from "./ProductCard";
import { Reveal } from "./Reveal";

type Filter = "all" | Category;
const PAGE = 8;

export function Showcase() {
  const [filter, setFilter] = useState<Filter>("all");
  const [limit, setLimit] = useState(PAGE);

  // Links like /#shop-rings select that category.
  useEffect(() => {
    const sync = () => {
      const m = window.location.hash.match(/^#shop-(\w+)$/);
      if (m && m[1] in CATEGORY_LABELS) {
        setFilter(m[1] as Category);
        setLimit(PAGE);
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const items = useMemo(
    () => (filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)),
    [filter],
  );

  const chips: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All", count: PRODUCTS.length },
    ...CATEGORY_INDEX.map((c) => ({
      id: c.id as Filter,
      label: CATEGORY_LABELS[c.id],
      count: PRODUCTS.filter((p) => p.category === c.id).length,
    })),
  ];

  return (
    <section id="shop" className="relative scroll-mt-28 bg-[var(--bg-soft)] px-5 py-20 md:px-10 md:py-28">
      {CATEGORY_INDEX.map((c) => (
        <span key={c.id} id={`shop-${c.id}`} className="absolute top-0 scroll-mt-28" aria-hidden="true" />
      ))}

      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-[var(--gold)]" />
                <p className="eyebrow">In the showroom</p>
              </div>
              <h2 className="mt-5 font-serif-display text-[38px] leading-[1.05] md:text-[56px]">
                Pieces ready to <span className="font-accent text-[var(--gold)]">wear home</span>
              </h2>
            </div>
            <p className="max-w-[300px] text-[14px] font-light leading-[1.7] text-[var(--muted)] md:text-right">
              {PRODUCTS.length} pieces in 22K gold. Tap any one and we will send today&apos;s price on WhatsApp.
            </p>
          </div>

          {/* Category tab bar */}
          <div className="mt-12 flex items-center justify-between gap-6 border-y border-[var(--border-strong)]">
            <div role="tablist" aria-label="Filter by category" className="no-scrollbar -mx-5 flex overflow-x-auto px-5 md:mx-0 md:px-0">
              {chips.map((c) => {
                const selected = filter === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setFilter(c.id);
                      setLimit(PAGE);
                    }}
                    className={`group relative flex shrink-0 items-start gap-1 px-4 py-5 transition-colors cursor-pointer md:px-5 ${
                      selected ? "text-[var(--ink)]" : "text-[var(--muted-2)] hover:text-[var(--ink)]"
                    }`}
                  >
                    <span className={`font-serif-display text-[17px] md:text-[19px] ${selected ? "" : "transition-transform duration-300 group-hover:-translate-y-0.5"}`}>
                      {c.label}
                    </span>
                    <sup className={`font-accent text-[13px] ${selected ? "text-[var(--gold)]" : ""}`}>{c.count}</sup>
                    {selected && (
                      <motion.span
                        layoutId="showcase-tab"
                        className="absolute inset-x-4 -bottom-px h-[2px] bg-[var(--gold)] md:inset-x-5"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <p className="hidden shrink-0 font-accent text-[16px] text-[var(--muted)] lg:block">
              Showing {Math.min(limit, items.length)} of {items.length}
            </p>
          </div>
        </Reveal>

        <motion.ul layout className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {items.slice(0, limit).map((p) => (
              <motion.li
                key={p.name}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={p} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <div className="mt-14 flex flex-col items-center gap-3">
          <p className="text-[13px] text-[var(--muted-2)]">
            Showing {Math.min(limit, items.length)} of {items.length}
          </p>
          {limit < items.length && (
            <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="btn-outline cursor-pointer">
              Show more
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
