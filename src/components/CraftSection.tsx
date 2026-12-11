"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { RevealText } from "./RevealText";
import { CRAFT_STEPS, IMAGES } from "@/lib/aura-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function CraftSection() {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const stepsWrapRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: imgProgress } = useScroll({
    target: imageWrapRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(imgProgress, [0, 1], ["-5%", "5%"]);

  const { scrollYProgress: stepsProgress } = useScroll({
    target: stepsWrapRef,
    offset: ["start 80%", "end 55%"],
  });

  return (
    <section
      id="craftsmanship"
      className="border-b border-[var(--border)] bg-[var(--bg)] py-12 md:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Left Workshop Photo with parallax */}
          <motion.div
            ref={imageWrapRef}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="lg:col-span-6"
          >
            <div
              data-cursor="media"
              className="group relative aspect-[4/5] w-full overflow-hidden bg-[var(--bg-soft)]"
            >
              <motion.img
                style={{ y: imgY, scale: 1.08 }}
                src={IMAGES.craftMicroscope}
                alt="A setter at the microscope"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
            </div>
          </motion.div>

          {/* Right Steps Content with scroll-drawn vertical progress line */}
          <div className="lg:col-span-6 flex flex-col">
            <RevealText
              as="h2"
              text="How a piece is made"
              className="font-serif-display text-3xl sm:text-4xl md:text-[42px] leading-[1.15] text-[var(--ink)]"
            />

            <div
              ref={stepsWrapRef}
              className="relative mt-8 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]"
            >
              {/* Scroll-driven vertical accent line */}
              <motion.div
                style={{ scaleY: stepsProgress, transformOrigin: "50% 0%" }}
                className="pointer-events-none absolute left-0 top-0 bottom-0 w-[2px] bg-[var(--accent)]"
              />

              {CRAFT_STEPS.map((step, idx) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.7, ease: EASE, delay: idx * 0.1 }}
                  className="grid grid-cols-12 gap-4 py-6 pl-4 transition-all duration-300 hover:pl-6"
                >
                  <span className="col-span-2 text-[12px] tracking-[0.12em] text-[var(--accent)] pt-1">
                    {step.number}
                  </span>
                  <div className="col-span-10 space-y-2">
                    <h3 className="font-serif-display text-xl text-[var(--ink)]">
                      {step.title}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-[var(--muted)]">
                      {step.copy}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 text-[13px] tracking-[0.03em] text-[var(--ink)] hover:text-[var(--muted)] transition-colors"
              >
                <span>Inside the workshop</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
