"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { RevealText } from "./RevealText";
import { IMAGES } from "@/lib/aura-data";

export function FilmSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.02, 1.08]);

  return (
    <section
      ref={containerRef}
      data-cursor="media"
      className="relative flex min-h-[60vh] w-full items-end overflow-hidden bg-[var(--bg-deep)] text-[var(--on-deep)]"
    >
      {/* Parallax Background Photo */}
      <motion.div
        style={{ y, scale }}
        className="pointer-events-none absolute inset-[-10%] z-0"
      >
        <img
          src={IMAGES.filmSetting}
          alt="Pavé diamonds along a white gold wave"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Atmospheric Scrim */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to top, rgba(10,9,8,0.72) 0%, rgba(10,9,8,0.28) 50%, rgba(10,9,8,0.18) 100%)",
        }}
      />

      {/* Editorial Copy */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 py-10 md:px-10 md:py-14">
        <div className="max-w-2xl space-y-4">
          <p className="text-[12px] uppercase tracking-[0.16em] text-white/75">
            The setting room
          </p>
          <RevealText
            as="h2"
            text="Light, set by hand."
            className="font-serif-display text-4xl sm:text-5xl md:text-[56px] leading-[1.08] text-white"
          />
          <p className="max-w-lg text-[15px] leading-relaxed text-white/85">
            Fourteen goldsmiths and setters, two microscopes, and no machine that
            touches a stone.
          </p>
        </div>
      </div>
    </section>
  );
}
