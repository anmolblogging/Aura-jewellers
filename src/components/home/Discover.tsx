"use client";

import { useRef } from "react";
import Image from "next/image";
import { CircleLink } from "../CircleLink";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { CATEGORY_INDEX, CATEGORY_LABELS } from "@/lib/aura-data";
import { Lotus } from "./Ornament";

const N = CATEGORY_INDEX.length;
const TURN = 45; // degrees between neighbouring cards on the tower
const PER_STEP_VH = 42; // scroll it takes to bring the next card round
const pad = (n: number) => String(n).padStart(2, "0");

const HEADLINE = "Discover six forms of temple gold, made by hand for the days you will remember.".split(" ");

/**
 * A headline word that comes into focus: it starts blurred, faint and a
 * little low, then sharpens and settles. Words follow one after another.
 */
function Word({ word, i }: { word: string; i: number }) {
  return (
    <motion.span
      className="mr-[0.22em] inline-block"
      initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
      whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.8, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      {word}
    </motion.span>
  );
}

/**
 * One card on the tower. Each sits a 45° turn round from the last and one
 * step lower, facing outwards. Cards that have passed keep turning, so their
 * backs show as they climb away at the top left.
 */
function TowerCard({ index, at }: { index: number; at: MotionValue<number> }) {
  const c = CATEGORY_INDEX[index];
  const centre = (N - 1) / 2;
  const transform = useTransform(at, (p) => {
    const r = index - p; // steps from the front
    // Each step is one card-spacing lower, and the whole tower drifts up a
    // little as it turns, as in the reference.
    const y = `calc(var(--step-y) * ${r} + var(--drift) * ${centre - p})`;
    return `translateY(${y}) rotateY(${r * TURN}deg) translateZ(var(--tower-r))`;
  });

  return (
    <motion.div
      style={{ transform }}
      className="absolute left-1/2 top-1/2 ml-[calc(var(--card-w)/-2)] mt-[calc(var(--card-w)/-3)] w-(--card-w)"
    >
      <CircleLink href={`/#shop-${c.id}`} className="group relative block aspect-[3/2] overflow-hidden bg-[var(--champagne)]">
        <Image
          src={c.image}
          alt={`${CATEGORY_LABELS[c.id]} in 22K gold`}
          fill
          sizes="(min-width: 768px) 36vw, 80vw"
          className="object-cover"
        />
        <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(24,14,11,0)_45%,rgba(24,14,11,0.4)_100%)]" />
        <span className="absolute left-[6%] top-[9%] text-[clamp(13px,1.6vw,24px)] font-extralight leading-none text-[var(--ivory)]">
          {pad(index + 1)}
        </span>
        <span className="absolute bottom-[8%] left-[6%] right-[6%] font-serif-display text-[clamp(22px,2.9vw,44px)] leading-[0.95] text-[var(--ivory)]">
          {CATEGORY_LABELS[c.id]}
        </span>
      </CircleLink>
    </motion.div>
  );
}

/**
 * The headline pins near the top and slowly shrinks and fades. The tower of
 * categories rises in front of it, pins, and turns one card at a time as
 * you scroll.
 */
function Tower() {
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  // Headline: from entering the screen until the tower stops turning
  const whole = useScroll({ target: wrap, offset: ["start end", "end end"] });
  const titleScale = useTransform(whole.scrollYProgress, [0, 0.92], [1, 0.4], { clamp: true });
  const titleOpacity = useTransform(whole.scrollYProgress, [0, 0.92], [1, 0.35], { clamp: true });

  // Tower: turns only while pinned
  const pinned = useScroll({ target: stage, offset: ["start start", "end end"] });
  const at = useTransform(pinned.scrollYProgress, [0, 1], [0, N - 1]);

  return (
    <div ref={wrap} className="relative">
      <div className="sticky top-[72px] z-0 md:top-[96px]">
        <motion.h2
          style={{ scale: titleScale, opacity: titleOpacity }}
          className="gutter mx-auto max-w-[1040px] origin-top pb-16 pt-6 text-center font-serif-display text-[clamp(32px,4.6vw,68px)] leading-[1.1] italic font-light tracking-[-0.02em] text-[var(--ink)]/85 md:pb-24"
        >
          {HEADLINE.map((w, i) => (
            <Word key={i} word={w} i={i} />
          ))}
        </motion.h2>
      </div>

      <div ref={stage} style={{ height: `${100 + (N - 1) * PER_STEP_VH}vh` }} className="relative z-10">
        <div
          className="sticky top-0 h-svh overflow-hidden [--card-w:58vw] [--tower-r:calc(var(--card-w)*1.25)] [--step-y:calc(var(--card-w)*0.46)] [--drift:calc(var(--card-w)*0.09)] md:[--card-w:min(23vw,360px)] md:[--tower-r:calc(var(--card-w)*1.3)] md:[--step-y:calc(var(--card-w)*0.46)] md:[--drift:calc(var(--card-w)*0.09)]"
          style={{ perspective: "1200px" }}
        >
          <div className="absolute inset-0 top-[8%] [transform-style:preserve-3d]">
            {CATEGORY_INDEX.map((cat, i) => (
              <TowerCard key={cat.id} index={i} at={at} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Still version for people who ask their device for less motion. */
function StillIndex() {
  return (
    <div className="container-site gutter py-20">
      <h2 className="t-h2 border-b border-[var(--ink)] pb-5">Discover</h2>
      <ol>
        {CATEGORY_INDEX.map((c, i) => (
          <li key={c.id} className="border-b border-[var(--border)]">
            <CircleLink href={`/#shop-${c.id}`} className="grid grid-cols-[56px_1fr_auto] items-center gap-4 py-5">
              <span className="relative h-[70px] w-[56px] overflow-hidden bg-[var(--champagne)]">
                <Image src={c.image} alt="" fill sizes="56px" className="object-cover" />
              </span>
              <span>
                <span className="block font-serif-display text-[30px] leading-tight md:text-[44px]">
                  <span className="mr-3 text-[17px] text-[var(--gold)]">{pad(i + 1)}</span>
                  {CATEGORY_LABELS[c.id]}
                </span>
                <span className="block text-[13px] font-light text-[var(--muted)]">{c.blurb}</span>
              </span>
              <span aria-hidden="true">→</span>
            </CircleLink>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Discover() {
  return (
    <section id="collection" className="scroll-mt-16 bg-[var(--bg-soft)]">
      {/* Chapter opening, so the page clearly moves on from the hero */}
      <div className="container-site gutter pt-10 md:pt-14">
        <div className="flex items-center justify-between gap-6 border-t-[3px] border-double border-[var(--gold)]/60 pt-4">
          <span className="t-kicker">Discover</span>
          <Lotus className="h-5 w-8 text-[var(--gold)]" />
          <span className="t-label text-[var(--muted-2)]">Six forms, 01–06</span>
        </div>
      </div>
      <div className="motion-reduce:hidden">
        <Tower />
      </div>
      <div className="hidden motion-reduce:block">
        <StillIndex />
      </div>
    </section>
  );
}
