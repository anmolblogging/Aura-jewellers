"use client";

import { motion } from "framer-motion";
import { RevealText } from "./RevealText";
import { SERVICES } from "@/lib/aura-data";

const EASE = [0.22, 1, 0.36, 1] as const;
const NUMERALS = ["I", "II", "III", "IV"];

export function ServicesSection() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--bg-soft)] py-12 md:py-16">
      {/* Animated warm radial light sweep */}
      <div className="fx-sweep" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10">
        <RevealText
          as="h2"
          text="The house, at your service"
          className="font-serif-display text-3xl sm:text-4xl md:text-[42px] leading-[1.15] text-[var(--ink)]"
        />

        <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[var(--border)] pt-7 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, ease: EASE, delay: idx * 0.08 }}
              className="group relative flex flex-col gap-2.5 pt-3 transition-transform duration-300 hover:-translate-y-1 before:absolute before:top-0 before:left-0 before:h-[1px] before:w-0 before:bg-[var(--accent)] before:transition-all before:duration-500 hover:before:w-12"
            >
              <span className="font-serif-display text-xs tracking-[0.14em] text-[var(--muted-2)]">
                {NUMERALS[idx]}
              </span>
              <h3 className="font-serif-display text-xl text-[var(--ink)]">
                {service.title}
              </h3>
              <p className="text-[14px] leading-relaxed text-[var(--muted)]">
                {service.copy}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
