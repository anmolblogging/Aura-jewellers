"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { PRODUCTS, TESTIMONIALS } from "@/lib/aura-data";

const EASE = [0.22, 1, 0.36, 1] as const;
const TITLE = ["Loved by the families", "who wear it"];

/* The gallery: sixteen pieces, so the row can loop without a visible seam */
const CARDS = PRODUCTS.filter((_, i) => i % 5 !== 4).slice(0, 16);
const N = CARDS.length;

/* Geometry at full size (scaled down on narrow screens) */
const CENTER = { w: 340, h: 440 };
const SIDE = { w: 300, h: 300 };
const FIRST_X = 400; // centre of the first side card
const GAP_X = 300; // spacing after that
const DEPTH = 190; // pushed back per step

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const wrap = (o: number) => ((((o + N / 2) % N) + N) % N) - N / 2;

/** Where a card sits, given how many steps it is from the centre. */
function pose(o: number, s: number) {
  const a = Math.abs(o);
  const side = Math.sign(o);
  const near = Math.min(a, 1);
  const x = a <= 1 ? a * FIRST_X : FIRST_X + (a - 1) * GAP_X;
  const rot = Math.min(a * 35, 90);
  const opacity = a <= 5 ? 1 : a >= 7 ? 0 : (7 - a) / 2;
  return {
    w: lerp(CENTER.w, SIDE.w, near) * s,
    h: lerp(CENTER.h, SIDE.h, near) * s,
    transform: `translateX(${side * x * s}px) translateZ(${-a * DEPTH * s}px) rotateY(${side * rot}deg)`,
    opacity,
    z: 100 - Math.round(a * 10),
  };
}

function Card({ index, pos, scale }: { index: number; pos: MotionValue<number>; scale: number }) {
  const p = CARDS[index];
  const o = useTransform(pos, (v) => wrap(index - v));
  const width = useTransform(o, (v) => pose(v, scale).w);
  const height = useTransform(o, (v) => pose(v, scale).h);
  const transform = useTransform(o, (v) => pose(v, scale).transform);
  const opacity = useTransform(o, (v) => pose(v, scale).opacity);
  const zIndex = useTransform(o, (v) => pose(v, scale).z);
  const shade = useTransform(o, (v) => Math.min(Math.abs(v) * 0.07, 0.35));

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]"
      style={{ width, height, x: "-50%", y: "-50%", zIndex, opacity }}
    >
      <motion.div className="relative h-full w-full overflow-hidden bg-[var(--champagne)] shadow-[0_30px_60px_-30px_rgba(41,37,31,0.45)]" style={{ transform }}>
        <Image src={p.image} alt="" fill sizes="340px" draggable={false} loading="eager" className="pointer-events-none object-cover" />
        <motion.span className="absolute inset-0 bg-[var(--bg)]" style={{ opacity: shade }} />
      </motion.div>
    </motion.div>
  );
}

/**
 * A fanned gallery of the pieces our customers wear, with their words
 * underneath. Scrolling the page moves the row; dragging nudges it.
 */
export function LovedBy() {
  const section = useRef<HTMLElement>(null);
  const nudge = useMotionValue(0);
  const [active, setActive] = useState(0);
  const [scale, setScale] = useState(1);
  const stage = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const drag = useRef<{ x: number; start: number; t: number; lastX: number; lastT: number } | null>(null);

  // The page scroll walks the row along: six cards pass while the section
  // crosses the screen. Dragging adds a nudge on top.
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });
  const scrolled = useTransform(scrollYProgress, [0, 1], [-3, 3]);
  const smooth = useSpring(scrolled, { stiffness: 110, damping: 28, mass: 0.6 });
  const pos = useTransform(() => (reduce ? 0 : smooth.get()) + nudge.get());

  useEffect(() => {
    const fit = () => setScale(Math.min(1, Math.max(0.52, window.innerWidth / 1440)));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useMotionValueEvent(pos, "change", (v) => {
    const i = ((Math.round(v) % N) + N) % N;
    if (i !== active) setActive(i);
  });

  const settle = (to: number) =>
    animate(nudge, to, reduce ? { duration: 0 } : { type: "spring", stiffness: 90, damping: 20, mass: 0.8 });


  const step = GAP_X * scale;

  const onDown = (e: React.PointerEvent) => {
    nudge.stop();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, start: nudge.get(), t: e.timeStamp, lastX: e.clientX, lastT: e.timeStamp };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    nudge.set(d.start - (e.clientX - d.x) / step);
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
  };
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    const moved = e.clientX - d.x;
    if (Math.abs(moved) < 4) {
      // A tap: go to the card on that side
      const r = stage.current?.getBoundingClientRect();
      if (r) {
        const fromCentre = e.clientX - (r.left + r.width / 2);
        if (Math.abs(fromCentre) > (CENTER.w * scale) / 2) settle(Math.round(nudge.get()) + Math.sign(fromCentre));
      }
      return;
    }
    const v = moved / Math.max(16, e.timeStamp - d.t); // px per ms over the whole drag
    settle(Math.round(nudge.get() - v * 4));
  };

  const t = TESTIMONIALS[active % TESTIMONIALS.length];

  return (
    <section ref={section} id="loved-by" className="scroll-mt-16 overflow-hidden bg-[var(--bg)] py-20 md:py-28">
      <div className="container-site gutter text-center">
        <p className="t-kicker flex items-center justify-center gap-3"><span>Kind words</span><span className="h-px w-6 bg-current opacity-50" /><span className="font-deva text-[13px] normal-case tracking-normal">शुभकामनाएँ</span></p>
        <h2 className="mx-auto mt-5 font-serif-display text-[clamp(40px,6vw,92px)] font-light italic leading-[1.02] tracking-[-0.02em]">
          {TITLE.map((line, li) => (
            <span key={line} className="block">
              {line.split(" ").map((w, i) => (
                <motion.span
                  key={i}
                  className="mr-[0.22em] inline-block last:mr-0"
                  initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
                  whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : (li * 4 + i) * 0.07, ease: EASE }}
                >
                  {w}
                </motion.span>
              ))}
            </span>
          ))}
        </h2>
      </div>

      {/* The gallery */}
      <div
        ref={stage}
        role="group"
        aria-roledescription="carousel"
        aria-label="Pieces our customers wear"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") settle(Math.round(nudge.get()) + 1);
          if (e.key === "ArrowLeft") settle(Math.round(nudge.get()) - 1);
        }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className="relative mt-10 cursor-grab touch-pan-y select-none focus-visible:outline-none active:cursor-grabbing md:mt-14"
        style={{ height: CENTER.h * scale + 60, perspective: 400 * Math.max(scale, 0.8) }}
      >
        {CARDS.map((p, i) => (
          <Card key={p.name} index={i} pos={pos} scale={scale} />
        ))}
        {/* Soft fade where the row runs off into the distance */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-[200] w-[12%] bg-[linear-gradient(90deg,var(--bg),transparent)]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-[200] w-[12%] bg-[linear-gradient(270deg,var(--bg),transparent)]" />
      </div>

      {/* Their words */}
      <div className="container-site gutter mt-10 md:mt-12">
        <div className="mx-auto min-h-[190px] max-w-[720px] text-center" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: reduce ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -8 }}
              transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
            >
              <span aria-hidden="true" className="block font-serif-display text-[64px] italic leading-[0.6] text-[var(--terracotta)]">&ldquo;</span>
              <blockquote className="mt-4 font-serif-display text-[21px] italic font-light leading-[1.45] md:text-[26px]">
                {t.quote}
              </blockquote>
              <figcaption className="mt-5 text-[13px]">
                <span className="font-medium">{t.name}</span>
                <span className="mx-2 text-[var(--gold)]">/</span>
                <span className="font-light text-[var(--muted)]">{t.detail}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
