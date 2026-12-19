"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { HOME_FAQS, enquireHref } from "@/lib/aura-data";
import { Reveal } from "./Reveal";

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-[var(--bg-soft)] px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">Good to know</p>
          <h2 className="mt-4 font-serif-display text-[36px] leading-[1.1] md:text-[46px]">
            Before you <span className="font-accent text-[var(--accent)]">ask</span>
          </h2>
          <p className="mt-5 max-w-[340px] text-[15px] font-light leading-[1.8] text-[var(--muted)]">
            Something else on your mind?{" "}
            <a href={enquireHref()} target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] underline underline-offset-4">
              Message us
            </a>{" "}
            and a person, not a bot, will reply.
          </p>
        </Reveal>

        <ul>
          {HOME_FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.question} className="border-b border-[var(--border-strong)] first:border-t">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-6 py-6 text-left cursor-pointer"
                >
                  <span className="font-accent text-[18px] text-[var(--muted-2)]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 font-serif-display text-[19px] md:text-[21px]">{f.question}</span>
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${isOpen ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]" : "border-[var(--border-strong)]"}`}>
                    {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-[42px] pr-14 text-[15px] font-light leading-[1.85] text-[var(--muted)]">{f.answer}</p>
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
