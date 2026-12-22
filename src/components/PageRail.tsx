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
 * A thin gold rule down the right margin with a small hanging jhumka, like the edge of a printed page.
 * As the page scrolls the jhumka glides down from the navbar on a gold thread,
 * and the jhumka sways a little with the speed of the scroll before settling.
 */
/** Height of the sticky navbar at xl: 28px padding above and below, the 40px seal, and the 5px double rule. */
const HEADER = 101;

export function PageRail() {
  const reduce = useReducedMotion();
  // Drawn only in the browser: whether motion is reduced is unknown on the server,
  // and guessing there gave a hydration mismatch.
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- mount flag
  useEffect(() => setMounted(true), []);
  const { scrollYProgress, scrollY } = useScroll();

  // Smoothed progress so the jhumka eases into place instead of snapping with the wheel.
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.4, restDelta: 0.0005 });

  // At the top of the page the jhumka hangs from the navbar's gold rule (HEADER px tall
  // where the rail shows, xl and up); by the end it has dropped to 88% of the screen.
  const top = useTransform(progress, (p) => `calc(${HEADER * (1 - p)}px + ${88 * p}%)`);

  // Pendulum sway: scroll velocity -> angle, springy so it swings and settles.
  const velocity = useVelocity(scrollY);
  const rawAngle = useTransform(velocity, [-2500, 0, 2500], [14, 0, -14], { clamp: true });
  const angle = useSpring(rawAngle, { stiffness: 120, damping: 8, mass: 0.6 });

  // The bulb brightens slightly while moving.
  const glow = useTransform(velocity, [-1500, 0, 1500], [1, 0.35, 1], { clamp: true });

  // The thread the jhumka hangs from: runs from the top of the screen down to the hook only,
  // so nothing shows below the jhumka. It is faint at rest and fully drawn while scrolling.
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
        className="absolute left-0 h-[76px] w-8"
        style={{ top: reduce ? `${HEADER}px` : top }}
      >
        {/* A jhumka: flower stud, small link, bell-shaped dome with a beaded rim and a pearl fringe. */}
        <motion.svg
          viewBox="0 0 32 76"
          className="h-[76px] w-8 text-[var(--gold)]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ rotate: reduce ? 0 : angle, originX: "50%", originY: "0%" }}
        >
          {/* hook */}
          <path d="M16 0v5.5" />
          {/* flower stud */}
          <g fill="var(--ivory)">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <circle
                key={deg}
                cx={16 + 3.2 * Math.cos((deg * Math.PI) / 180)}
                cy={10 + 3.2 * Math.sin((deg * Math.PI) / 180)}
                r="1.7"
              />
            ))}
          </g>
          <circle cx="16" cy="10" r="1.9" fill="currentColor" stroke="none" />
          {/* link */}
          <path d="M16 15v3.5" />
          <circle cx="16" cy="20" r="1.4" fill="currentColor" stroke="none" />
          {/* dome */}
          <path d="M5.5 42C5.5 31 10 22.5 16 21.5c6 1 10.5 9.5 10.5 20.5H5.5Z" fill="var(--ivory)" />
          <path d="M9.2 30.5c4.4-1.6 9.2-1.6 13.6 0M7 37c5.8-2 12.2-2 18 0" />
          {[11, 16, 21].map((x) => (
            <circle key={x} cx={x} cy={x === 16 ? 33.4 : 34} r="0.9" fill="currentColor" stroke="none" />
          ))}
          {/* beaded rim */}
          <path d="M4.5 42h23" />
          {[7, 10, 13, 16, 19, 22, 25].map((x) => (
            <circle key={x} cx={x} cy="44" r="1.1" fill="currentColor" stroke="none" />
          ))}
          {/* pearl fringe */}
          {[
            [7, 51],
            [11.5, 54],
            [20.5, 54],
            [25, 51],
          ].map(([x, y]) => (
            <g key={x}>
              <path d={`M${x} 45.5V${y - 1.6}`} />
              <circle cx={x} cy={y} r="1.6" fill="var(--ivory)" />
            </g>
          ))}
          {/* centre drop */}
          <path d="M16 45.5V58.5" />
          <motion.circle
            cx="16"
            cy="63"
            r="6"
            fill="var(--gold)"
            stroke="none"
            style={{ opacity: reduce ? 0 : glow, filter: "blur(3px)" }}
          />
          <path d="M16 58.5c2.3 2.4 3 4.2 3 5.6a3 3 0 0 1-6 0c0-1.4.7-3.2 3-5.6Z" fill="var(--ivory)" />
          <circle cx="16" cy="64" r="1.1" fill="currentColor" stroke="none" />
        </motion.svg>
      </motion.div>
    </div>
  );
}
