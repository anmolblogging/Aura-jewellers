"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HOME_FAQS, enquireHref } from "@/lib/aura-data";
import { Kicker } from "./Ornament";

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-16 md:py-24">
      <div className="container-site gutter grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <Kicker deva="सवाल">Before you visit</Kicker>
            <h2 className="t-h2 mt-4">Questions we hear most</h2>
            <p className="mt-5 max-w-[32ch] text-[14px] font-light leading-[1.8] text-[var(--muted)]">
              Something else on your mind?{" "}
              <a href={enquireHref()} target="_blank" rel="noopener noreferrer" className="text-[var(--ink)] underline decoration-[var(--gold)] underline-offset-4 hover:text-[var(--burgundy)]">
                Ask us on WhatsApp
              </a>
              .
            </p>
          </div>
        </div>

        <ul className="md:col-span-7 md:col-start-6">
          {HOME_FAQS.map((f, i) => {
            const isOpen = open === i;
            const id = `faq-${i}`;
            return (
              <li key={f.question} className="border-b border-dashed border-[var(--gold)]/50 first:border-t first:border-solid">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={id}
                  className="group flex w-full cursor-pointer items-baseline justify-between gap-6 py-6 text-left"
                >
                  <span
                    className={`font-serif-display text-[22px] leading-snug transition-colors duration-500 md:text-[26px] ${
                      isOpen ? "text-[var(--burgundy)]" : "group-hover:text-[var(--burgundy)]"
                    }`}
                  >
                    {f.question}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--gold)]/60 font-serif-display text-[18px] leading-none text-[var(--terracotta)]" aria-hidden="true">
                    {isOpen ? "–" : "+"}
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
                      <p className="max-w-[60ch] pb-7 text-[15px] font-light leading-[1.8] text-[var(--muted)]">{f.answer}</p>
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
