"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { TESTIMONIALS, productByName } from "@/lib/aura-data";

const LETTERS = TESTIMONIALS.map((t) => ({ ...t, product: productByName(t.piece) }));
type Letter = (typeof LETTERS)[number];

const READ_MS = 8000; // time on each spread before the page turns
const TURN_S = 1.25; // how long one page takes to turn
const TURN_EASE = [0.645, 0.045, 0.355, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/* Old paper: cream stock, the shop's paper grain, and a little foxing at the corners */
const PAPER: React.CSSProperties = {
  backgroundColor: "#f5ecd9",
  backgroundImage:
    "radial-gradient(120% 90% at 50% 50%, transparent 62%, rgba(150,105,45,0.16) 100%), url(/textures/framer-paper.jpg)",
  backgroundSize: "100% 100%, cover",
  backgroundBlendMode: "normal, multiply",
};

/* The fold of the spine, shaded on the inner edge of each page */
const SPINE = {
  left: "linear-gradient(to left, rgba(70,42,16,0.28), rgba(70,42,16,0.08) 5%, transparent 14%)",
  right: "linear-gradient(to right, rgba(70,42,16,0.28), rgba(70,42,16,0.08) 5%, transparent 14%)",
};

/** The left-hand page: the piece, pasted in like a photograph in an album. */
function LeftPage({ l, k }: { l: Letter; k: number }) {
  return (
    <div className="relative flex h-full flex-col px-[8%] pb-6 pt-7" style={PAPER}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: SPINE.left }} />
      <p className="t-label relative text-center text-[9px] text-[var(--muted-2)]">Gifting from the vault</p>
      <div className="relative mx-auto mt-6 w-[62%] max-w-[min(250px,27svh)] flex-1">
        <div className="rounded-t-full border border-[var(--gold)]/70 bg-[var(--rose)]/70 p-[6px] shadow-[0_14px_26px_-18px_rgba(42,31,26,0.7)]">
          <div className="arch relative aspect-[3/4] bg-[#e9d6b4]">
            <Image src={l.product.image} alt={l.product.name} fill sizes="250px" className="object-cover [filter:sepia(0.12)_contrast(1.02)]" />
          </div>
        </div>
        <p className="t-label mt-5 text-center text-[var(--muted)]">The piece</p>
        <p className="mt-1 text-center font-serif-display text-[18px] text-[var(--ink)]">{l.product.name}</p>
      </div>
      <p className="relative mt-4 text-center font-serif-display text-[13px] text-[var(--gold)]">{2 * k + 1}</p>
    </div>
  );
}

/** The right-hand page: the letter itself, with a drop capital and a signature. */
function RightPage({ l, k }: { l: Letter; k: number }) {
  const [first, ...rest] = l.quote;
  return (
    <div className="relative flex h-full flex-col px-[9%] pb-6 pt-7" style={PAPER}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block" style={{ background: SPINE.right }} />
      <p className="t-label relative text-center text-[9px] text-[var(--muted-2)]">Silver that carries the moment · {pad(k + 1)}</p>

      {/* On a phone the book shows one page, so the piece sits small at the top */}
      <div className="relative mx-auto mt-5 w-[86px] md:hidden">
        <div className="rounded-t-full bg-[var(--rose)]/70 p-[3px]">
          <div className="arch relative aspect-[3/4]">
            <Image src={l.product.image} alt={l.product.name} fill sizes="86px" className="object-cover" />
          </div>
        </div>
      </div>

      <div className="relative flex flex-1 flex-col justify-center">
        <span aria-hidden="true" className="mx-auto mb-5 block h-px w-12 bg-[var(--gold)]/70 max-md:mt-5" />
        <blockquote className="font-serif-display text-[18px] leading-[1.5] text-[var(--ink)] md:text-[clamp(18px,1.55vw,23px)]">
          <span className="float-left mr-2 mt-1 font-serif-display text-[3.4em] leading-[0.8] text-[var(--terracotta)]">{first}</span>
          {rest.join("")}
        </blockquote>
        <div className="mt-7 flex items-center gap-4">
          <span aria-hidden="true" className="h-px w-10 bg-[var(--gold)]" />
          <span>
            <span className="block font-serif-display text-[21px] text-[var(--terracotta)]">{l.name}</span>
            <span className="t-label mt-1 block text-[var(--muted)]">{l.detail}</span>
          </span>
        </div>
      </div>
      <p className="relative mt-4 text-center font-serif-display text-[13px] text-[var(--gold)]">{2 * k + 2}</p>
    </div>
  );
}

type Turn = { from: number; to: number; dir: "fwd" | "back" };

/**
 * The gifting notes, bound into an old book. Each note is a spread: the
 * piece on the left page, the note on the right. The pages turn on their own
 * while the book is in view, or when a page number is chosen.
 */
export function Notes() {
  const [i, setI] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  const [held, setHeld] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const running = inView && !held && !turn;

  const go = (to: number) => {
    if (turn || to === i) return;
    if (reduce) return setI(to);
    // On a phone only one page shows, so every turn goes forward
    const wide = window.matchMedia("(min-width: 768px)").matches;
    setTurn({ from: i, to, dir: wide && to < i ? "back" : "fwd" });
  };
  const next = () => go((i + 1) % LETTERS.length);
  const done = () => {
    if (!turn) return;
    setI(turn.to);
    setTurn(null);
  };

  // What lies flat on each side while a page is in the air
  const leftK = turn ? (turn.dir === "fwd" ? turn.from : turn.to) : i;
  const rightK = turn ? (turn.dir === "fwd" ? turn.to : turn.from) : i;

  return (
    <section
      ref={ref}
      id="loved-by"
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
      className="scroll-mt-20 border-y border-[var(--gold)]/40 bg-[var(--bg-soft)] section-y"
    >
      <div className="container-site gutter">
        <div className="grid gap-5 border-b border-[var(--gold)]/50 pb-5 md:grid-cols-12 md:items-end md:gap-x-[var(--grid-x)]">
          <div className="md:col-span-7">
            <p className="t-kicker">Gifting</p>
            <h2 className="t-h2 mt-4">Weddings, anniversaries, corporate gifts, christenings.</h2>
          </div>
          <p className="text-[16px] leading-[1.6] text-[var(--muted)] md:col-span-4 md:col-start-9 md:pb-2">
            Any piece from the Vault can be wrapped for the occasion, and comes with a history your family can trace.
          </p>
        </div>

        {/* The book: a leather cover, a block of page edges, and the open spread */}
        <div className="mx-auto mt-head max-w-[1080px]" aria-live={running ? "off" : "polite"}>
          <div className="relative rounded-[10px] bg-[linear-gradient(135deg,#7a3418,#5a2410_55%,#3f190b)] p-[10px] shadow-[0_40px_70px_-40px_rgba(42,31,26,0.9)] md:p-[14px]">
            {/* Gilt tooling on the cover */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-[4px] rounded-[7px] border border-[var(--gold)]/45 md:inset-[6px]" />

            {/* Page edges, stacked under the open pages */}
            <div aria-hidden="true" className="absolute inset-x-[16px] bottom-[5px] h-[8px] rounded-b-[3px] bg-[repeating-linear-gradient(to_bottom,#efe3c8_0_1px,#d9c7a2_1px_2px)] md:inset-x-[22px] md:bottom-[7px]" />

            <div className="relative grid h-[600px] [perspective:2400px] max-md:overflow-hidden md:h-[clamp(420px,min(46vw,calc(100svh-250px)),600px)] md:grid-cols-2">
              <div className="hidden md:block">
                <LeftPage l={LETTERS[leftK]} k={leftK} />
              </div>
              <div className="h-full">
                <RightPage l={LETTERS[rightK]} k={rightK} />
              </div>

              {/* The page in the air: one letter on its front, the next on its back */}
              {turn && (
                <motion.div
                  key={`${turn.from}-${turn.to}`}
                  className={`absolute inset-y-0 z-10 w-full [transform-style:preserve-3d] md:w-1/2 ${turn.dir === "fwd" ? "right-0" : "left-0"}`}
                  style={{ transformOrigin: turn.dir === "fwd" ? "left center" : "right center" }}
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: turn.dir === "fwd" ? -180 : 180 }}
                  transition={{ duration: TURN_S, ease: TURN_EASE }}
                  onAnimationComplete={done}
                >
                  <div className="absolute inset-0 [backface-visibility:hidden]">
                    {turn.dir === "fwd" ? <RightPage l={LETTERS[turn.from]} k={turn.from} /> : <LeftPage l={LETTERS[turn.from]} k={turn.from} />}
                    <motion.div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{ background: `linear-gradient(${turn.dir === "fwd" ? "to left" : "to right"}, rgba(42,31,26,0.05), rgba(42,31,26,0.4))` }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 0.9, 0.9] }}
                      transition={{ duration: TURN_S / 2, ease: "easeIn" }}
                    />
                  </div>
                  <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    {turn.dir === "fwd" ? <LeftPage l={LETTERS[turn.to]} k={turn.to} /> : <RightPage l={LETTERS[turn.to]} k={turn.to} />}
                    <motion.div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{ background: `linear-gradient(${turn.dir === "fwd" ? "to left" : "to right"}, rgba(42,31,26,0.4), rgba(42,31,26,0.05))` }}
                      initial={{ opacity: 0.9 }}
                      animate={{ opacity: [0.9, 0.9, 0] }}
                      transition={{ duration: TURN_S, ease: "easeOut" }}
                    />
                  </div>
                </motion.div>
              )}

              {/* The spine, down the middle of the spread */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-[2px] -translate-x-1/2 bg-[rgba(70,42,16,0.35)] md:block" />
            </div>
          </div>
        </div>

        {/* Page numbers; a gold line runs out under the letter being read */}
        <div className="mx-auto mt-5 flex max-w-[1080px] items-center justify-between gap-6 border-t border-[var(--gold)]/50 pt-4">
          <div role="tablist" aria-label="Gifting pages" className="flex flex-wrap gap-x-5 gap-y-2">
            {LETTERS.map((l, k) => {
              const on = k === (turn ? turn.to : i);
              return (
                <button
                  key={l.name}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-label={`Page: ${l.name}`}
                  onClick={() => go(k)}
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
          <button type="button" onClick={next} className="shrink-0 cursor-pointer font-serif-display text-[16px] text-[var(--terracotta)] hover:underline">
            Turn the page →
          </button>
        </div>
      </div>
    </section>
  );
}
