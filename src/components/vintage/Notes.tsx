"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView} from "framer-motion";
import { TESTIMONIALS, productByName } from "@/lib/aura-data";

const LETTERS = TESTIMONIALS.map((t) => ({ ...t, product: productByName(t.piece) }));
const EASE = [0.22, 1, 0.36, 1] as const;
const READ_MS = 8000; // time on each letter before the next one is laid down
const pad = (n: number) => String(n).padStart(2, "0");

/* An old photograph developing: from a faded, warm sepia print to full colour */
const PHOTO = {
  initial: { opacity: 0, scale: 1.06, filter: "sepia(1) contrast(0.7) brightness(1.15) blur(3px)" },
  animate: { opacity: 1, scale: 1, filter: "sepia(0) contrast(1) brightness(1) blur(0px)" },
  exit: { opacity: 0, filter: "sepia(1) contrast(0.8) brightness(1.1) blur(2px)" },
};

/* Words come up like ink soaking into paper, one after another */
const INK = {
  hidden: { opacity: 0, filter: "blur(5px)", color: "rgba(169,126,47,0.9)" },
  shown: { opacity: 1, filter: "blur(0px)", color: "rgba(42,31,26,1)" },
};

/**
 * Customers' words, set like letters kept in the shop: the piece they bought
 * in its arch, their note and signature beside it. The letters turn on their
 * own; they hold only while off screen or while someone tabs through them.
 */
export function Notes() {
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const n = LETTERS[i];
  const next = () => setI((v) => (v + 1) % LETTERS.length);
  const running = inView && !held;

  return (
    <section
      ref={ref}
      id="loved-by"
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
      className="scroll-mt-20 border-y border-[var(--gold)]/40 bg-[var(--bg-soft)] section-y"
    >
      <div className="container-site gutter">
        <div className="flex items-end justify-between gap-6 border-b border-[var(--gold)]/50 pb-5">
          <h2 className="t-h2">From our customers</h2>
        </div>

        <div className="mt-head grid items-center gap-10 md:grid-cols-12 md:gap-x-[var(--grid-x)]">
          {/* The piece they wrote about */}
          <figure className="mx-auto w-[60vw] max-w-[280px] md:col-span-4 md:mx-0 md:w-auto md:max-w-[300px]">
            <div className="rounded-t-full bg-[var(--rose)]/80 p-[6px]">
              <div className="arch relative aspect-[3/4] bg-[#e9d6b4]">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={n.product.image}
                    className="absolute inset-0"
                    {...PHOTO}
                    transition={{ duration: 1.6, ease: EASE }}
                  >
                    <Image src={n.product.image} alt={n.product.name} fill sizes="(min-width: 768px) 300px, 60vw" className="object-cover" />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            <figcaption className="mt-4 h-12">
              <p className="t-label text-[var(--muted)]">The piece</p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={n.product.name}
                  className="mt-1 font-serif-display text-[17px]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {n.product.name}
                </motion.p>
              </AnimatePresence>
            </figcaption>
          </figure>

          {/* Their note, inked in, then signed */}
          <div className="md:col-span-7 md:col-start-6" aria-live={running ? "off" : "polite"}>
            <AnimatePresence mode="wait">
              <motion.figure
                key={n.name}
                initial="hidden"
                animate="shown"
                exit={{ opacity: 0, filter: "blur(4px) sepia(1)", transition: { duration: 0.6 } }}
                transition={{ staggerChildren: 0.035 }}
                className="md:min-h-[300px]"
              >
                <blockquote className="font-serif-display text-[21px] italic leading-[1.4] md:text-[24px]">
                  {n.quote.split(" ").map((w, k) => (
                    <motion.span key={k} variants={INK} transition={{ duration: 0.9, ease: EASE }} className="inline-block whitespace-pre">
                      {w}{" "}
                    </motion.span>
                  ))}
                </blockquote>
                <motion.figcaption
                  variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
                  transition={{ duration: 0.8, ease: EASE }}
                  className="mt-9 flex items-center gap-4"
                >
                  <span aria-hidden="true" className="h-px w-10 bg-[var(--gold)]" />
                  <span>
                    <span className="block font-serif-display text-[22px] italic text-[var(--terracotta)]">{n.name}</span>
                    <span className="t-label mt-1 block text-[var(--muted)]">{n.detail}</span>
                  </span>
                </motion.figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
        </div>

        {/* The letters, numbered like pages; a gold line runs out under the one being read */}
        <div className="mt-head flex items-center justify-between gap-6 border-t border-[var(--gold)]/50 pt-5">
          <div role="tablist" aria-label="Customer letters" className="flex flex-wrap gap-x-5 gap-y-2">
            {LETTERS.map((l, k) => {
              const on = k === i;
              return (
                <button
                  key={l.name}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-label={`Letter from ${l.name}`}
                  onClick={() => setI(k)}
                  className={`relative cursor-pointer pb-1.5 font-serif-display text-[15px] tabular-nums transition-colors ${
                    on ? "text-[var(--terracotta)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {pad(k + 1)}
                  {on && (
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-[var(--terracotta)]/25">
                      <span
                        key={i}
                        onAnimationEnd={next}
                        className="letter-timer block h-full origin-left bg-[var(--terracotta)]"
                        style={{ animationDuration: `${READ_MS}ms`, animationPlayState: running ? "running" : "paused" }}
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <button type="button" onClick={next} className="shrink-0 cursor-pointer font-serif-display text-[16px] italic text-[var(--terracotta)] hover:underline">
            Next letter →
          </button>
        </div>
      </div>
    </section>
  );
}
