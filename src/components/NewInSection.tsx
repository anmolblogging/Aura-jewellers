"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { RevealText } from "./RevealText";
import { NEW_IN_PRODUCTS } from "@/lib/aura-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function NewInSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="new-in"
      className="border-b border-[var(--border)] bg-[var(--bg)] py-12 md:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <RevealText
            as="h2"
            text="New in the workshop"
            className="font-serif-display text-3xl sm:text-4xl md:text-[42px] leading-[1.15] text-[var(--ink)]"
          />

          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 text-[13px] tracking-[0.03em] text-[var(--ink)] hover:text-[var(--muted)] transition-colors"
          >
            <span>Shop all</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 4-Card Product Grid with Spotlight Hover */}
        <div
          className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {NEW_IN_PRODUCTS.map((product, idx) => {
            const isHovered = hoveredIdx === idx;
            const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;

            return (
              <motion.article
                key={product.id}
                onMouseEnter={() => setHoveredIdx(idx)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                animate={{
                  scale: isHovered ? 1.045 : isDimmed ? 0.985 : 1,
                  opacity: isDimmed ? 0.58 : 1,
                  zIndex: isHovered ? 20 : 1,
                }}
                transition={{ duration: 0.45, ease: EASE }}
                className="group relative flex flex-col"
              >
                <Link href="/contact" className="block">
                  <div
                    data-cursor="media"
                    className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--bg-soft)] transition-shadow duration-500"
                    style={{
                      boxShadow: isHovered
                        ? "0 24px 56px rgba(10, 9, 8, 0.24)"
                        : "none",
                    }}
                  >
                    {/* Primary Photo */}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-0"
                    />
                    {/* Hover Photo */}
                    <img
                      src={product.hoverImage}
                      alt={`${product.name} alternate view`}
                      className="absolute inset-0 h-full w-full object-cover opacity-0 scale-105 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-100"
                    />
                    {/* Floating Corner Pill */}
                    <span
                      className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 px-3 py-1.5 text-[11px] uppercase tracking-[0.12em] opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
                      style={{
                        backgroundColor:
                          "color-mix(in srgb, var(--bg) 92%, transparent)",
                        color: "var(--ink)",
                      }}
                    >
                      <span>Enquire</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>

                  <div className="mt-4 flex flex-col gap-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-serif-display text-lg text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                        {product.name}
                      </h3>
                      <span className="text-[13px] text-[var(--ink)] tabular-nums shrink-0">
                        {product.price}
                      </span>
                    </div>
                    <p className="text-[13px] text-[var(--muted)]">
                      {product.material}
                    </p>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
