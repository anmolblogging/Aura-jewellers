"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HOME_FAQS } from "@/lib/aura-data";
import { SectionHeader } from "./SectionHeader";

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="border-t border-[var(--border)] py-16 md:py-20">
      <div className="container-site gutter">
        <SectionHeader
          title="FAQ"
          description="On purity, pricing and ordering. If yours is not answered here, send it to us on WhatsApp."
        />

        <ul className="mt-10 border-t border-[var(--ink)] md:mt-12">
          {HOME_FAQS.map((f, i) => {
            const isOpen = open === i;
            const id = `faq-${i}`;
            return (
              <li key={f.question} className="border-b border-[var(--border)]">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={id}
                  className="group grid w-full cursor-pointer grid-cols-[40px_1fr_auto] items-center gap-4 py-6 text-left md:grid-cols-12 md:gap-8 md:py-7"
                >
                  <span className="font-serif-display text-[18px] text-[var(--gold)] md:col-span-1 md:text-[22px]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`font-serif-display text-[21px] leading-snug transition-colors duration-500 md:col-span-9 md:col-start-2 md:text-[28px] ${
                      isOpen ? "text-[var(--burgundy)]" : "group-hover:text-[var(--burgundy)]"
                    }`}
                  >
                    {f.question}
                  </span>
                  <span
                    className={`flex h-10 w-10 items-center justify-center justify-self-end border transition-colors duration-500 md:col-span-2 md:col-start-11 ${
                      isOpen
                        ? "border-[var(--burgundy)] bg-[var(--burgundy)] text-[var(--ivory)]"
                        : "border-[var(--ink)]/20 group-hover:border-[var(--burgundy)]"
                    }`}
                    aria-hidden="true"
                  >
                    <span className={`relative h-3 w-3 transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`}>
                      <span className="absolute left-0 top-1/2 h-px w-3 bg-current" />
                      <span className="absolute left-1/2 top-0 h-3 w-px bg-current" />
                    </span>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={id}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-[40px_1fr] gap-4 pb-8 md:grid-cols-12 md:gap-8">
                        <p className="col-start-2 max-w-[62ch] text-[15px] font-light leading-[1.8] text-[var(--muted)] md:col-span-7 md:col-start-2">
                          {f.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
