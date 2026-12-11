"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { RevealText } from "./RevealText";
import { STATS, PRESS_LOGOS } from "@/lib/aura-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function IntroductionSection() {
  return (
    <section className="border-b border-[var(--border)] bg-[var(--bg)] py-12 md:py-16">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Editorial Statement + Atelier Note (balanced 12-col layout with zero dead space) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-9">
            <RevealText
              as="h2"
              text="Aura is a small house on Al Wasl Road. Every piece is drawn, set and finished by hand in our Dubai workshop, and every watch is assembled for us by an independent maker in the Jura."
              className="font-serif-display text-3xl sm:text-4xl md:text-[42px] leading-[1.2] tracking-[-0.01em] text-[var(--ink)]"
              stagger={0.018}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.75, ease: EASE, delay: 0.15 }}
            className="lg:col-span-3 flex flex-col gap-3 border-l border-[var(--border)] pl-5 py-1"
          >
            <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted-2)]">
              Villa 21 · Jumeirah 1
            </span>
            <p className="text-[13px] leading-relaxed text-[var(--muted)]">
              18k hallmarked gold, natural South Sea pearls, and GIA-certified stones.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.1em] text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
            >
              <span>Visit the atelier</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </div>

        {/* 4-column Numbers Grid with animated hairline borders */}
        <div className="relative mt-10 grid grid-cols-2 gap-y-8 gap-x-6 py-6 lg:grid-cols-4 lg:gap-x-10">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, ease: EASE }}
            style={{ transformOrigin: "0% 50%" }}
            className="absolute top-0 left-0 right-0 h-[1px] bg-[var(--border)]"
          />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            style={{ transformOrigin: "0% 50%" }}
            className="absolute bottom-0 left-0 right-0 h-[1px] bg-[var(--border)]"
          />

          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, ease: EASE, delay: idx * 0.08 }}
              className="flex flex-col gap-1.5"
            >
              <span className="font-serif-display text-3xl sm:text-4xl text-[var(--ink)]">
                {stat.value}
              </span>
              <span className="text-[13px] leading-relaxed text-[var(--muted)]">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Press Marquee */}
        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10">
          <span className="shrink-0 text-[12px] uppercase tracking-[0.14em] text-[var(--muted-2)]">
            As featured in
          </span>

          <div className="relative flex-1 overflow-hidden">
            <div className="animate-marquee items-center gap-12">
              {[...PRESS_LOGOS, ...PRESS_LOGOS].map((logo, idx) => (
                <span
                  key={`${logo}-${idx}`}
                  className="font-serif-display text-lg sm:text-xl tracking-[0.04em] text-[var(--muted)] hover:text-[var(--ink)] transition-colors duration-300 whitespace-nowrap pr-12"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
