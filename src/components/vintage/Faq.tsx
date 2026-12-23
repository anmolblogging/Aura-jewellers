"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HOME_FAQS, enquireHref } from "@/lib/aura-data";

/** Questions buyers ask, as a ruled, numbered list like the index of an old catalogue. */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="framer-paper section-y">
      <div className="container-site gutter grid gap-y-[var(--head-gap)] md:grid-cols-12 md:gap-x-[var(--grid-x)]">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <p className="t-kicker">Good to know</p>
            <h2 className="t-h2 mt-4">Frequently asked questions</h2>
            <p className="mt-5 max-w-[32ch] text-[16px] leading-[1.6] text-[var(--muted)]">
              Something we haven&apos;t covered? Write to us and a member of the workshop will reply.{" "}
              <a href={enquireHref()} target="_blank" rel="noopener noreferrer" className="font-serif-display text-[16px] text-[var(--terracotta)] hover:underline">
                Contact us
              </a>
              .
            </p>
          </div>
        </div>

        <ul className="border-b border-[var(--gold)]/50 md:col-span-7 md:col-start-6">
          {HOME_FAQS.map((f, i) => {
            const isOpen = open === i;
            const id = `faq-${i}`;
            return (
              <li key={f.question} className="border-t border-[var(--gold)]/50">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={id}
                  className="group flex w-full cursor-pointer items-baseline gap-5 py-6 text-left"
                >
                  <span className="t-label w-7 shrink-0 text-[var(--gold)]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 font-serif-display text-[20px] leading-snug transition-colors group-hover:text-[var(--terracotta)] md:text-[23px]">{f.question}</span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 font-serif-display text-[26px] font-light leading-none text-[var(--terracotta)] transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={id}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[58ch] pb-7 pl-12 text-[16px] leading-[1.6] text-[var(--muted)]">{f.answer}</p>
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
