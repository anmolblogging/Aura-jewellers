"use client";

import { useEffect, useMemo, useState } from "react";
import { CATEGORY_INDEX, CATEGORY_LABELS, PRODUCTS, type Category } from "@/lib/aura-data";
import { ProductCard } from "./ProductCard";
import { SectionHeader } from "./SectionHeader";

type Filter = "all" | Category;
const PAGE = 12;

/* "All pieces" is a sampler: just one piece from each category */
const MIXED = CATEGORY_INDEX.flatMap((c) => PRODUCTS.find((p) => p.category === c.id) ?? []);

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

  const items = useMemo(() => (filter === "all" ? MIXED : PRODUCTS.filter((p) => p.category === filter)), [filter]);

  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: "All pieces" },
    ...CATEGORY_INDEX.map((c) => ({ id: c.id as Filter, label: CATEGORY_LABELS[c.id] })),
  ];

  return (
    <section id="shop" className="relative scroll-mt-16 bg-[var(--bg-soft)] pt-[var(--head-gap)] pb-[var(--section)]">
      {CATEGORY_INDEX.map((c) => (
        <span key={c.id} id={`shop-${c.id}`} className="absolute top-0 scroll-mt-16" aria-hidden="true" />
      ))}

      <div className="container-site gutter">
        <SectionHeader
          title="The showroom"
          description="Every piece below is available to order. Open one to see it closer and ask for today's price."
        />

        <div
          role="tablist"
          aria-label="Filter by category"
          className="no-scrollbar -mx-[var(--gutter)] mt-head flex gap-8 overflow-x-auto border-b border-[var(--gold)]/50 px-[var(--gutter)] md:mx-0 md:px-0"
        >
          {tabs.map((t) => {
            const selected = filter === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setFilter(t.id);
                  setLimit(PAGE);
                }}
                className={`-mb-px shrink-0 cursor-pointer whitespace-nowrap border-b pb-3 font-serif-display text-[18px] italic transition-colors duration-300 md:text-[20px] ${
                  selected
                    ? "border-[var(--terracotta)] text-[var(--terracotta)]"
                    : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <ul className={`mt-head grid grid-cols-2 gap-grid md:grid-cols-3 ${filter === "all" ? "" : "xl:grid-cols-4"}`}>
          {items.slice(0, limit).map((p) => (
            <li key={p.name}>
              <ProductCard product={p} sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw" />
            </li>
          ))}
        </ul>

        {limit < items.length && (
          <div className="mt-head flex items-center justify-center gap-6">
            <span className="h-px w-16 bg-[var(--border-strong)]" />
            <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="t-label link-line cursor-pointer">
              Show {Math.min(PAGE, items.length - limit)} more
            </button>
            <span className="h-px w-16 bg-[var(--border-strong)]" />
          </div>
        )}
      </div>
    </section>
  );
}
