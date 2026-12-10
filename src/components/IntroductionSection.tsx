"use client";

import { motion } from "framer-motion";
import { RevealText } from "./RevealText";
import { STATS, PRESS_LOGOS } from "@/lib/aura-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function IntroductionSection() {
  return (
    <section className="border-b border-[var(--border)] bg-[var(--bg)] py-12 md:py-16">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Editorial Statement with word-by-word masked reveal */}
        <div className="max-w-4xl">
          <RevealText
            as="h2"
            text="Aura is a small house on Al Wasl Road. Every piece is drawn, set and finished by hand in our Dubai workshop, and every watch is assembled for us by an independent maker in the Jura."
            className="font-serif-display text-3xl sm:text-4xl md:text-[44px] leading-[1.2] tracking-[-0.01em] text-[var(--ink)]"
            stagger={0.022}
          />
        </div>

        {/* 4-column Numbers Grid */}
        <div className="mt-10 grid grid-cols-2 gap-y-8 gap-x-6 border-t border-b border-[var(--border)] py-6 lg:grid-cols-4 lg:gap-x-10">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: EASE, delay: idx * 0.08 }}
              className="flex flex-col gap-2"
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
                  className="font-serif-display text-lg sm:text-xl tracking-[0.04em] text-[var(--muted)] whitespace-nowrap pr-12"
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
