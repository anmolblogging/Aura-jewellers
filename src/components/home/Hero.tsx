"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { CircleLink } from "../CircleLink";
import { motion, useMotionValue, useScroll, useTransform, type MotionValue } from "framer-motion";
import { enquireHref, productByName } from "@/lib/aura-data";

/*
 * The hero is one long pinned scene. As the page scrolls:
 *   0.00–0.10  the opening line blurs away
 *   0.00–1.00  a giant line of type slides right to left, inverting over the photograph
 *   0.00–0.62  the photograph grows and changes piece
 *   0.66–0.72  it fans out into a row of five
 *   0.85–0.91  the row folds into a zig-zag
 * while loose pieces drift up past it all.
 */

const SCENE_VH = 805; // height of the scene
const TRAVEL_VH = SCENE_VH - 100; // how far it scrolls while pinned

const HAAR = productByName("Majestic Multi-Layered Haar");

/* The five photographs, left to right as they end up in the row */
const FRAMES = [
  { src: "/products/sets/set-6/04.jpg", alt: "Chandelier drop necklace on a velvet bust" },
  { src: "/products/sets/set-7/01.jpg", alt: "Blue bloom necklace and earrings" },
  { src: HAAR.image, alt: `${HAAR.name}, on burgundy velvet` },
  { src: "/products/sets/set-8/03.jpg", alt: "Ribbon earrings on a gold stand" },
  { src: "/products/sets/set-5/03.jpg", alt: "Leaf garland necklace on a velvet bust" },
];
/* The order they take turns in the middle before fanning out (ends on the centre one) */
const SEQUENCE = [4, 3, 1, 0, 2];
const SWAP_AT = [0, 0.11, 0.3, 0.45, 0.62];

const SLOT_X = [-1.87, -0.98, 0, 0.98, 1.87]; // in widths of the centre photograph
const SLOT_SCALE = [0.8, 0.9, 1, 0.9, 0.8];
const SLOT_TILT = [-30, 30, 0, -30, 30]; // degrees, once the row folds

/* Loose pieces drifting up through the scene. x and w in vw, y in vh at the start */
const FLOATERS = [
  { src: "/products/sets/set-2/05.jpg", x: 26, y: 2, w: 15, rot: -14, speed: 1, blur: 0 },
  { src: "/products/sets/set-8/07.jpg", x: 71, y: 34, w: 7, rot: 22, speed: 0.7, blur: 2 },
  { src: "/products/sets/set-6/09.jpg", x: 17, y: 72, w: 9, rot: 18, speed: 0.7, blur: 2 },
  { src: "/products/sets/set-4/06.jpg", x: 50, y: 84, w: 14, rot: -10, speed: 1, blur: 0 },
  { src: "/products/sets/set-3/06.jpg", x: 84, y: 150, w: 6, rot: 12, speed: 0.7, blur: 2 },
  { src: "/products/sets/set-7/06.jpg", x: 70, y: 215, w: 13, rot: 19, speed: 0.9, blur: 0 },
  { src: "/products/sets/set-5/06.jpg", x: 12, y: 270, w: 15, rot: 28, speed: 1, blur: 0 },
  { src: "/products/sets/set-1/05.jpg", x: 40, y: 330, w: 7, rot: -8, speed: 0.7, blur: 2 },
  { src: "/products/sets/set-7/05.jpg", x: 11, y: 420, w: 13, rot: 7, speed: 1.05, blur: 0 },
  { src: "/products/sets/set-8/06.jpg", x: 71, y: 438, w: 12, rot: -5, speed: 1, blur: 0 },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * (3 - 2 * v);
const ramp = (p: number, from: number, to: number) => ease(clamp01((p - from) / (to - from)));

function Frame({ i, p }: { i: number; p: MotionValue<number> }) {
  const f = FRAMES[i];
  const spread = (v: number) => ramp(v, 0.66, 0.72);
  const grow = (v: number) => 0.5 + 0.5 * clamp01(v);

  const x = useTransform(() => {
    const v = p.get();
    return `calc(var(--pw) * ${(SLOT_X[i] * spread(v) * grow(v)).toFixed(4)})`;
  });
  const scale = useTransform(() => {
    const v = p.get();
    return grow(v) * (1 + (SLOT_SCALE[i] - 1) * spread(v));
  });
  const rotateY = useTransform(() => SLOT_TILT[i] * ramp(p.get(), 0.85, 0.91));
  const opacity = useTransform(() => {
    const v = p.get();
    if (spread(v) > 0.001) return 1;
    let showing = SEQUENCE[0];
    SWAP_AT.forEach((at, n) => {
      if (v >= at) showing = SEQUENCE[n];
    });
    return showing === i ? 1 : 0;
  });

  return (
    <motion.div
      style={{ x, scale, rotateY, opacity, zIndex: 3 - Math.abs(i - 2) }}
      className="frame-gold arch absolute h-[calc(var(--pw)*4/3)] w-[var(--pw)] p-[5px] shadow-[0_18px_40px_-24px_rgba(42,31,26,0.6)]"
    >
      <div className="arch relative h-full w-full bg-[var(--champagne)]">
        <Image src={f.src} alt={f.alt} fill preload={i === 4} sizes="(min-width: 768px) 21vw, 34vw" className="object-cover" />
      </div>
    </motion.div>
  );
}

function Floater({ f, p }: { f: (typeof FLOATERS)[number]; p: MotionValue<number> }) {
  const y = useTransform(() => `${f.y - f.speed * p.get() * TRAVEL_VH}vh`);
  const rotate = useTransform(() => f.rot + p.get() * 12 * (f.rot < 0 ? -1 : 1));
  return (
    <motion.div
      aria-hidden="true"
      style={{ y, rotate, left: `${f.x}vw`, width: `${f.w}vw`, filter: f.blur ? `blur(${f.blur}px)` : undefined }}
      className="absolute top-0 aspect-square min-w-[64px] mix-blend-multiply"
    >
      <Image src={f.src} alt="" fill sizes="15vw" className="object-contain brightness-[1.06]" />
    </motion.div>
  );
}

function Scene() {
  const section = useRef<HTMLElement>(null);
  const line = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress: p } = useScroll({ target: section, offset: ["start start", "end end"] });

  // The giant line travels from just inside the right edge until it has fully left on the left
  const vw = useMotionValue(1440);
  const lineW = useMotionValue(4000);
  useEffect(() => {
    const measure = () => {
      vw.set(window.innerWidth);
      if (line.current) lineW.set(line.current.scrollWidth);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (line.current) ro.observe(line.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [vw, lineW]);
  const lineX = useTransform(() => {
    const w = vw.get();
    const from = 0.875 * w;
    const to = -(lineW.get() + 0.67 * w);
    return from + (to - from) * p.get();
  });

  const lineOpacity = useTransform(p, [0, 0.04], [0, 1]);
  const introOpacity = useTransform(p, [0, 0.1], [1, 0]);
  const introFilter = useTransform(() => `blur(${(ramp(p.get(), 0.03, 0.1) * 10).toFixed(2)}px)`);
  const introEvents = useTransform(p, (v) => (v < 0.05 ? "auto" : "none"));

  return (
    <section ref={section} style={{ height: `${SCENE_VH}vh` }} className="relative bg-[var(--ivory)]">
      <div className="sticky top-0 h-svh overflow-hidden bg-[var(--ivory)] [--pw:34vw] md:[--pw:20.8vw]">
        {/* Photographs */}
        <div className="absolute inset-0 flex items-center justify-center [perspective:1200px]">
          {FRAMES.map((_, i) => (
            <Frame key={i} i={i} p={p} />
          ))}
        </div>

        {/* The giant line: light type with "difference" reads as ink on parchment and inverts over the photographs */}
        <motion.h1
          ref={line}
          style={{ x: lineX, opacity: lineOpacity }}
          className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 whitespace-nowrap font-serif-display text-[30vw] font-light italic leading-none tracking-[-0.03em] text-[#c8c9bb] mix-blend-difference md:text-[14vw]"
        >
          Antique gold, made by hand to be handed down.
        </motion.h1>

        {/* Opening line */}
        <motion.div
          style={{ opacity: introOpacity, filter: introFilter, pointerEvents: introEvents }}
          className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center"
        >
          {/* Folio line across the top, as on the title page of an old catalogue */}
          <div className="t-label absolute inset-x-0 top-[96px] hidden items-center justify-between px-12 text-[var(--muted)] md:flex lg:px-[72px]">
            <span className="text-[var(--terracotta)]">Al Wasl Road · Dubai</span>
            <span>Temple jewellery &amp; bridal gold</span>
            <span>Hallmarked 22K · Price on request</span>
          </div>
          <p className="t-kicker mb-[calc(var(--pw)*0.36)]">Temple jewellery in 22K gold</p>
          <p className="font-serif-display text-[clamp(36px,4.4vw,68px)] font-light italic leading-[1.02] tracking-[-0.02em] text-[var(--ink)] [text-shadow:0_0_24px_var(--ivory)]">
            Heirlooms, made by hand
          </p>
          <p className="mt-[calc(var(--pw)*0.3)] font-deva text-[clamp(20px,1.8vw,28px)] text-[var(--gold)]">विरासत</p>
          <div className="absolute inset-x-0 bottom-10 flex flex-col items-center gap-5 md:bottom-12">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              <CircleLink href="/#collection" className="btn-solid">
                Explore collection
              </CircleLink>
              <a href={enquireHref()} target="_blank" rel="noopener noreferrer" className="link-line t-label text-[var(--ink)]">
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </motion.div>

        {/* Loose pieces */}
        <div className="pointer-events-none absolute inset-0">
          {FLOATERS.map((f) => (
            <Floater key={f.src} f={f} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* Without motion: the line and the row of photographs, still */
function Still() {
  return (
    <section className="bg-[var(--ivory)] px-5 pb-16 pt-12 md:px-12 md:pb-24 md:pt-16">
      <p className="t-kicker">Temple jewellery in 22K gold</p>
      <h1 className="t-display mt-5 max-w-[16ch]">Antique gold, made by hand to be handed down.</h1>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <CircleLink href="/#collection" className="btn-solid">
          Explore collection
        </CircleLink>
        <a href={enquireHref()} target="_blank" rel="noopener noreferrer" className="link-line t-label text-[var(--ink)]">
          Enquire on WhatsApp
        </a>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-5">
        {FRAMES.map((f) => (
          <div key={f.src} className="arch relative aspect-[3/4] bg-[var(--champagne)]">
            <Image src={f.src} alt={f.alt} fill sizes="(min-width: 768px) 20vw, 50vw" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}

export function Hero() {
  return (
    <>
      <div className="motion-reduce:hidden">
        <Scene />
      </div>
      <div className="hidden motion-reduce:block">
        <Still />
      </div>
    </>
  );
}
