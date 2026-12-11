"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { RevealText } from "./RevealText";
import { COLLECTIONS } from "@/lib/aura-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function CollectionsSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="collections"
      className="relative border-b border-[var(--border)] bg-[var(--bg-soft)] py-12 md:py-16 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Heading */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <RevealText
            as="h2"
            text="Four collections, one hand"
            className="font-serif-display text-3xl sm:text-4xl md:text-[42px] leading-[1.15] text-[var(--ink)]"
          />

          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 text-[13px] tracking-[0.03em] text-[var(--ink)] hover:text-[var(--muted)] transition-colors"
          >
            <span>View all</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Edge-to-edge 4-Column Spotlight Strip (Kritarra-style hover expansion) */}
      <div
        className="mt-8 mx-auto max-w-[1440px] px-0 md:px-10"
        onMouseLeave={() => setHoveredIdx(null)}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 overflow-visible">
          {COLLECTIONS.map((col, idx) => {
            const isHovered = hoveredIdx === idx;
            const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;

            return (
              <motion.article
                key={col.name}
                onMouseEnter={() => setHoveredIdx(idx)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                animate={{
                  scale: isHovered ? 1.07 : isDimmed ? 0.985 : 1,
                  opacity: isDimmed ? 0.62 : 1,
                  zIndex: isHovered ? 30 : 1,
                }}
                transition={{ duration: 0.45, ease: EASE }}
                className="relative cursor-pointer"
                style={{
                  boxShadow: isHovered
                    ? "0 32px 72px rgba(10, 9, 8, 0.45)"
                    : "none",
                }}
              >
                <Link href="/contact" className="block relative aspect-[3/4] w-full overflow-hidden bg-[var(--bg-warm)]">
                  <div data-cursor="media" className="relative h-full w-full">
                    <img
                      src={col.image}
                      alt={col.line}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out"
                      style={{
                        transform: isHovered ? "scale(1.06)" : "scale(1)",
                      }}
                    />

                    {/* Editorial dark gradient scrim */}
                    <div
                      className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(10,9,8,0.82) 0%, rgba(10,9,8,0.22) 45%, rgba(10,9,8,0.08) 100%)",
                        opacity: isHovered ? 1 : 0.85,
                      }}
                    />

                    {/* Index tag */}
                    <span className="pointer-events-none absolute top-4 left-5 text-[11px] tracking-[0.14em] text-white/75">
                      0{idx + 1}
                    </span>

                    {/* Bottom overlay title + animated Explore CTA */}
                    <div className="absolute inset-x-0 bottom-0 p-6 md:p-7 flex flex-col">
                      <h3
                        className="font-serif-display text-2xl md:text-[28px] transition-colors duration-300"
                        style={{
                          color: isHovered
                            ? "#ffffff"
                            : "rgba(255, 255, 255, 0.82)",
                        }}
                      >
                        {col.name}
                      </h3>
                      <p className="mt-1 text-[13px] text-white/70">
                        {col.line}
                      </p>

                      <div
                        className="mt-4 overflow-hidden transition-all duration-400"
                        style={{
                          maxHeight: isHovered ? "44px" : "0px",
                          opacity: isHovered ? 1 : 0,
                          transform: isHovered
                            ? "translateY(0)"
                            : "translateY(8px)",
                        }}
                      >
                        <span className="inline-block text-[12px] tracking-[0.06em] text-white/95 pb-1.5 border-b border-[#d4af7a]">
                          Explore the collection
                        </span>
                      </div>
                    </div>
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
