"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";

const EASE = [0.65, 0, 0.35, 1] as const;

/**
 * Reveals its child by drawing a mask upward the first time it scrolls into
 * view. Use for the few images that deserve an entrance, not for everything.
 */
export function MaskReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  // Observe an unclipped wrapper: a fully clipped element never counts as
  // being in view, so watching the masked element itself would never fire.
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduce = useReducedMotion();
  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={false}
        animate={{ clipPath: reduce || inView ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
        transition={{ duration: reduce ? 0 : 1.4, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Moves its child a little slower than the page for a gentle depth effect. */
export function Parallax({
  children,
  className = "",
  distance = 60,
}: {
  children: React.ReactNode;
  className?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-distance, distance]);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="absolute inset-[-80px_0]">
        {children}
      </motion.div>
    </div>
  );
}

/** Lifts a block of text into place once, quietly. */
export function TextRise({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  // Same markup on the server and in the browser either way (a plain <div> for
  // reduced motion caused a hydration mismatch that left the text hidden):
  // with reduced motion the text simply appears without the lift.
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={reduce ? { duration: 0 } : { duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
