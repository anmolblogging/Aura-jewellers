"use client";

import { useEffect, useMemo, useState } from "react";
import { CATEGORY_INDEX, CATEGORY_LABELS, PRODUCTS, type Category } from "@/lib/aura-data";
import { ProductCard } from "./ProductCard";
import { SectionHeader } from "./SectionHeader";

type Filter = "all" | Category;
const PAGE = 12;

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

  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: "All pieces" },
    ...CATEGORY_INDEX.map((c) => ({ id: c.id as Filter, label: CATEGORY_LABELS[c.id] })),
  ];

  return (
    <section id="shop" className="relative scroll-mt-16 border-t border-[var(--border)] py-16 md:py-20">
      {CATEGORY_INDEX.map((c) => (
        <span key={c.id} id={`shop-${c.id}`} className="absolute top-0 scroll-mt-16" aria-hidden="true" />
      ))}

      <div className="container-site gutter">
        <SectionHeader
          title="The showroom"
          description="Every piece below is available to order. Tap one to ask for today's price on WhatsApp."
        />

        <div
          role="tablist"
          aria-label="Filter by category"
          className="no-scrollbar -mx-5 mt-12 flex gap-8 overflow-x-auto md:mt-16 border-b border-[var(--border)] px-5 md:mx-0 md:gap-10 md:px-0"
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
                className={`t-label relative shrink-0 pb-4 transition-colors duration-500 cursor-pointer ${
                  selected ? "text-[var(--ink)]" : "text-[var(--muted-2)] hover:text-[var(--ink)]"
                }`}
              >
                {t.label}
                <span
                  className={`absolute inset-x-0 -bottom-px h-px origin-left bg-[var(--ink)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    selected ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 md:mt-16 md:grid-cols-3 md:gap-x-8 md:gap-y-16 xl:grid-cols-4">
          {items.slice(0, limit).map((p) => (
            <li key={p.name}>
              <ProductCard product={p} sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw" />
            </li>
          ))}
        </ul>

        {limit < items.length && (
          <div className="mt-16 flex items-center justify-center gap-6">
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
