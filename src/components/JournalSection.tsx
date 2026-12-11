"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { RevealText } from "./RevealText";
import { JOURNAL_POSTS } from "@/lib/aura-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function JournalSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="journal"
      className="border-b border-[var(--border)] bg-[var(--bg)] py-12 md:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <RevealText
            as="h2"
            text="From the journal"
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

        {/* 3-Card Journal Grid with Spotlight Hover */}
        <div
          className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {JOURNAL_POSTS.map((post, idx) => {
            const isHovered = hoveredIdx === idx;
            const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;

            return (
              <motion.article
                key={post.title}
                onMouseEnter={() => setHoveredIdx(idx)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                animate={{
                  scale: isHovered ? 1.04 : isDimmed ? 0.985 : 1,
                  opacity: isDimmed ? 0.6 : 1,
                  zIndex: isHovered ? 20 : 1,
                }}
                transition={{ duration: 0.45, ease: EASE }}
                className="group relative"
              >
                <Link href="/contact" className="block">
                  <div
                    data-cursor="media"
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-soft)] transition-shadow duration-500"
                    style={{
                      boxShadow: isHovered
                        ? "0 24px 56px rgba(10, 9, 8, 0.22)"
                        : "none",
                    }}
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-[12px] tracking-[0.06em] uppercase text-[var(--muted-2)]">
                    <span>{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="mt-1.5 font-serif-display text-xl text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                    {post.title}
                  </h3>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
