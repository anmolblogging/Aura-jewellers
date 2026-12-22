"use client";

import { useEffect, useMemo, useState } from "react";
import { CATEGORY_BLURBS, CATEGORY_INDEX, CATEGORY_LABELS, PRODUCTS, collectionHref, type Category } from "@/lib/aura-data";
import { CircleLink } from "../CircleLink";
import { ProductCard } from "./ProductCard";
import { SectionHeader } from "./SectionHeader";

type Filter = "all" | Category;

/* One row only: as many pieces as the grid has columns (2, then 3 from md, 4 from xl) */
const rowItem = (i: number) => (i >= 3 ? "hidden xl:block" : i >= 2 ? "hidden md:block" : "");


/* "All pieces" is a sampler: just one piece from each category */
const MIXED = CATEGORY_INDEX.flatMap((c) => PRODUCTS.find((p) => p.category === c.id) ?? []);

export function Showcase() {
  const [filter, setFilter] = useState<Filter>("all");

  // Links like /#shop-rings select that category.
  useEffect(() => {
    const sync = () => {
      const m = window.location.hash.match(/^#shop-(\w+)$/);
      if (m && m[1] in CATEGORY_LABELS) {
        setFilter(m[1] as Category);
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
          kicker="The showroom"
          title="Find your expression"
          description="Explore the world of Ambar House Diamonds & Gemstones. Every piece is available to order: open one to see it closer and ask for the price."
        />

        {/* The tabs, with "View all" at the end of the line: it opens the whole of the chosen tab */}
        <div className="mt-head flex items-end gap-6 border-b border-[var(--gold)]/50">
        <div
          role="tablist"
          aria-label="Filter by category"
          className="no-scrollbar -mb-px flex min-w-0 flex-1 gap-8 overflow-x-auto"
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
                }}
                className={`shrink-0 cursor-pointer whitespace-nowrap border-b pb-3 font-serif-display text-[18px] transition-colors duration-300 md:text-[20px] ${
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
          <CircleLink
            href={collectionHref(filter)}
            className="group shrink-0 whitespace-nowrap pb-3 font-serif-display text-[17px] text-[var(--terracotta)] md:text-[18px]"
          >
            <span className="group-hover:underline">View all</span>{" "}
            <span aria-hidden="true" className="inline-block transition-transform duration-500 group-hover:translate-x-1.5">→</span>
            <span className="sr-only"> {filter === "all" ? "pieces" : CATEGORY_LABELS[filter].toLowerCase()}</span>
          </CircleLink>
        </div>

        {filter !== "all" && (
          <p className="mt-6 max-w-[56ch] font-serif-display text-[19px] leading-[1.4] text-[var(--muted)]">{CATEGORY_BLURBS[filter]}</p>
        )}

        <ul className={`mt-head grid grid-cols-2 gap-grid md:grid-cols-3 ${filter === "all" ? "" : "xl:grid-cols-4"}`}>
          {items.slice(0, filter === "all" ? 3 : 4).map((p, i) => (
            <li key={p.name} className={rowItem(i)}>
              <ProductCard product={p} sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
