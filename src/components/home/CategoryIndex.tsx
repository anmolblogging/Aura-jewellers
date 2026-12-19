"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_INDEX, CATEGORY_LABELS, PRODUCTS } from "@/lib/aura-data";
import { Reveal } from "./Reveal";

/**
 * Editorial index of categories: a numbered list on the left, with the
 * hovered category's photograph shown large in a temple arch on the right.
 */
export function CategoryIndex() {
  const [active, setActive] = useState(0);
  const current = CATEGORY_INDEX[active];

  return (
    <section id="categories" className="scroll-mt-28 px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow">The collection</p>
            <h2 className="mt-4 max-w-[560px] font-serif-display text-[36px] leading-[1.1] md:text-[50px]">
              Six ways to wear <span className="font-accent text-[var(--accent)]">22K gold</span>
            </h2>
          </Reveal>

          <ol className="mt-12 border-t border-[var(--border-strong)]">
            {CATEGORY_INDEX.map((c, i) => {
              const count = PRODUCTS.filter((p) => p.category === c.id).length;
              const isActive = i === active;
              return (
                <li key={c.id} className="border-b border-[var(--border-strong)]">
                  <Link
                    href={`/#shop-${c.id}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group grid grid-cols-[48px_1fr_auto] items-center gap-4 py-5 md:py-6"
                  >
                    <span className={`font-accent text-[20px] transition-colors ${isActive ? "text-[var(--accent)]" : "text-[var(--muted-2)]"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className={`block font-serif-display text-[26px] leading-tight transition-transform duration-500 md:text-[32px] ${isActive ? "translate-x-2 text-[var(--accent)]" : ""}`}>
                        {CATEGORY_LABELS[c.id]}
                      </span>
                      <span className="mt-1 block text-[13px] font-light text-[var(--muted)]">{c.blurb}</span>
                    </span>
                    <span className="flex items-center gap-3 text-[12px] text-[var(--muted-2)]">
                      <span className="hidden sm:inline">{count} pieces</span>
                      <ArrowUpRight className={`h-5 w-5 transition-all duration-300 ${isActive ? "rotate-45 text-[var(--accent)]" : ""}`} />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="relative hidden lg:block">
          <div className="sticky top-32">
            <div className="arch-pointed relative aspect-[4/5] overflow-hidden bg-[var(--bg-warm)]">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={current.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image src={current.image} alt={`${CATEGORY_LABELS[current.id]} in 22K gold`} fill sizes="40vw" className="object-cover" />
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="mt-4 text-center font-accent text-[20px] text-[var(--muted)]">{CATEGORY_LABELS[current.id]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
