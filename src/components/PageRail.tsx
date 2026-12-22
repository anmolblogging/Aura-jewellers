"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useEffect, useState } from "react";

/**
 * A thin gold rule down the right margin with a small hanging diamond pendant.
 * As the page scrolls the pendant glides down from the navbar on a gold thread,
 * and the pendant sways a little with the speed of the scroll before settling.
 */
/** Height of the sticky navbar at xl: the 32px sister-house strip, the 91px bar and its 1px gold rule. */
const HEADER = 124;

export function PageRail() {
  const reduce = useReducedMotion();
  // Drawn only in the browser: whether motion is reduced is unknown on the server,
  // and guessing there gave a hydration mismatch.
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- mount flag
  useEffect(() => setMounted(true), []);
  const { scrollYProgress, scrollY } = useScroll();

  // Smoothed progress so the pendant eases into place instead of snapping with the wheel.
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.4, restDelta: 0.0005 });

  // At the top of the page the pendant hangs from the navbar's gold rule (HEADER px tall
  // where the rail shows, xl and up); by the end it has dropped to 88% of the screen.
  const top = useTransform(progress, (p) => `calc(${HEADER * (1 - p)}px + ${88 * p}%)`);

  // Pendulum sway: scroll velocity -> angle, springy so it swings and settles.
  const velocity = useVelocity(scrollY);
  const rawAngle = useTransform(velocity, [-2500, 0, 2500], [14, 0, -14], { clamp: true });
  const angle = useSpring(rawAngle, { stiffness: 120, damping: 8, mass: 0.6 });

  // The bulb brightens slightly while moving.
  const glow = useTransform(velocity, [-1500, 0, 1500], [1, 0.35, 1], { clamp: true });

  // The thread the pendant hangs from: runs from the top of the screen down to the hook only,
  // so nothing shows below the pendant. It is faint at rest and fully drawn while scrolling.
  const cordHeight = top;
  const rawCordOpacity = useTransform(velocity, [-800, 0, 800], [1, 0.25, 1], { clamp: true });
  const cordOpacity = useSpring(rawCordOpacity, { stiffness: 80, damping: 20 });

  if (!mounted) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-y-0 right-4 z-40 hidden w-8 xl:block">
      <motion.span
        className="absolute left-1/2 top-0 w-px -translate-x-1/2 bg-[var(--gold)]"
        style={{
          height: reduce ? `${HEADER}px` : cordHeight,
          opacity: reduce ? 0.4 : cordOpacity,
        }}
      />
      <motion.div
        className="absolute left-0 h-16 w-8"
        style={{ top: reduce ? `${HEADER}px` : top }}
      >
        {/* A solitaire diamond pendant: a bail, four claws and a brilliant-cut stone seen from the side. */}
        <motion.svg
          viewBox="0 0 32 64"
          className="h-16 w-8 text-[var(--gold)]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ rotate: reduce ? 0 : angle, originX: "50%", originY: "0%" }}
        >
          {/* thread and bail */}
          <path d="M16 0v4" />
          <ellipse cx="16" cy="8" rx="2.4" ry="3.6" />
          <path d="M16 11.6v3.4" />
          {/* claws */}
          <path d="M11 22.5l1.6-6.5h6.8l1.6 6.5" />
          {/* the light it catches while moving */}
          <motion.circle cx="16" cy="34" r="11" fill="var(--gold)" stroke="none" style={{ opacity: reduce ? 0 : glow, filter: "blur(5px)" }} />
          {/* brilliant cut: table, crown, girdle and pavilion */}
          <path d="M10 22h12l7 8-13 26L3 30Z" fill="var(--ivory)" />
          <path d="M3 30h26M10 22l-2.5 8L16 56M22 22l2.5 8L16 56M13.5 22L16 30l2.5-8M7.5 30L16 30l8.5 0M11.5 30L16 56l4.5-26" strokeWidth="0.8" />
          {/* a small four-point sparkle */}
          <path d="M25 17v5M22.5 19.5h5" strokeWidth="0.8" />
        </motion.svg>
      </motion.div>
    </div>
  );
}
