"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { RevealText } from "./RevealText";
import { JOURNAL_POSTS } from "@/lib/aura-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function JournalSection() {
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

        {/* 3-Card Journal Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {JOURNAL_POSTS.map((post, idx) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 24, clipPath: "inset(8% 0 0 0)" }}
              whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.85, ease: EASE, delay: idx * 0.09 }}
              className="group transition-transform duration-500 ease-out hover:-translate-y-1"
            >
              <Link href="/contact" className="block">
                <div
                  data-cursor="media"
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-soft)]"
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
          ))}
        </div>
      </div>
    </section>
  );
}
