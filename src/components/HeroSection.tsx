"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { IMAGES } from "@/lib/aura-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const pendantY = useTransform(scrollYProgress, [0, 1], [0, 85]);
  const pendantScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--bg)]"
    >
      {/* Subtle warm radial aura behind hero */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.65, 0.35], scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[540px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(216, 180, 130, 0.18) 0%, transparent 70%)",
        }}
      />

      {/* Delicate rotating celestial filigree ring */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[380px] md:h-[460px] md:w-[460px] rounded-full border border-[var(--border)] opacity-55"
      >
        <div className="absolute inset-5 rounded-full border border-dashed border-[var(--border)]" />
      </motion.div>

      <div className="relative z-10 mx-auto flex min-h-[calc(86vh-4rem)] max-w-[1440px] flex-col justify-between px-5 pt-5 pb-6 md:px-10 md:pt-7 md:pb-8">
        {/* Top Monumental Wordmark + Floating Pendant */}
        <div className="relative flex flex-1 flex-col items-center justify-center py-4 md:py-6">
          <motion.div
            style={{ y: wordmarkY }}
            className="pointer-events-none select-none text-center"
          >
            <h1 className="font-serif-display text-[19vw] md:text-[15vw] lg:text-[180px] leading-[0.88] tracking-[0.26em] pl-[0.26em] font-light text-[var(--ink)] opacity-95">
              {"AURA".split("").map((letter, idx) => (
                <motion.span
                  key={letter + idx}
                  className="inline-block"
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.9,
                    ease: EASE,
                    delay: 1.45 + idx * 0.08,
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </h1>
          </motion.div>

          {/* Centered Pendant Image with gentle breathing float */}
          <motion.div
            style={{ y: pendantY, scale: pendantScale }}
            data-cursor="media"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 1.55 }}
            className="relative -mt-6 md:-mt-14 z-10 w-[230px] sm:w-[270px] md:w-[320px] lg:w-[360px]"
          >
            <motion.img
              src={IMAGES.heroPendant}
              alt="A golden South Sea pearl pendant on a fine gold chain"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="h-auto w-full object-contain drop-shadow-[0_24px_48px_rgba(20,19,18,0.12)]"
            />
          </motion.div>
        </div>

        {/* Bottom Editorial Copy + CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: EASE, delay: 1.7 }}
          className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between pt-6 border-t border-[var(--border)]"
        >
          <div className="max-w-xl space-y-2.5">
            <p className="text-[12px] uppercase tracking-[0.14em] text-[var(--muted-2)]">
              Fine jewellery and independent watches, made in Dubai
            </p>
            <p className="font-serif-display text-xl sm:text-2xl leading-[1.35] text-[var(--ink)]">
              Pearls, diamonds and hand-worked gold from our workshop on Al Wasl Road,
              and watches made for us in the Jura.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="#new-in"
              className="btn-luxury inline-flex items-center justify-center px-6 py-3.5 text-[13px] tracking-[0.03em] transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
              style={{
                backgroundColor: "var(--ink)",
                color: "var(--bg)",
              }}
            >
              <span className="relative z-10">Shop the collection</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-[var(--border-strong)] px-6 py-3.5 text-[13px] tracking-[0.03em] text-[var(--ink)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--bg-soft)] active:scale-[0.98]"
            >
              Book a private viewing
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
