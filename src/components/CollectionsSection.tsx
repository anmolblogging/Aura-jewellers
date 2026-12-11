"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { RevealText } from "./RevealText";
import { COLLECTIONS } from "@/lib/aura-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function CollectionsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Subtle staggered editorial column parallax on desktop
  const evenY = useTransform(scrollYProgress, [0, 1], [16, -16]);

  return (
    <section
      ref={sectionRef}
      id="collections"
      className="border-b border-[var(--border)] bg-[var(--bg-soft)] py-12 md:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Heading */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <RevealText
            as="h2"
            text="Four collections, one hand"
            className="font-serif-display text-3xl sm:text-4xl md:text-[42px] leading-[1.15] text-[var(--ink)]"
          />

          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 text-[13px] tracking-[0.03em] text-[var(--ink)] hover:text-[var(--muted)] transition-colors"
          >
            <span>View all</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Collections Rail / Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COLLECTIONS.map((col, idx) => (
            <motion.article
              key={col.name}
              style={idx % 2 === 1 ? { y: evenY } : undefined}
              initial={{ opacity: 0, y: 24, clipPath: "inset(8% 0 0 0)" }}
              whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.85, ease: EASE, delay: idx * 0.09 }}
              className="group transition-transform duration-500 ease-out hover:-translate-y-1.5"
            >
              <Link href="/contact" className="block">
                <div
                  data-cursor="media"
                  className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--bg-warm)]"
                >
                  <img
                    src={col.image}
                    alt={col.line}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute top-3 left-3 text-[11px] tracking-[0.14em] text-white/85 drop-shadow">
                    0{idx + 1}
                  </span>
                </div>

                <div className="mt-4 flex flex-col gap-0.5 pb-2 relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[var(--ink)] after:transition-all after:duration-500 group-hover:after:w-full">
                  <h3 className="font-serif-display text-xl text-[var(--ink)]">
                    {col.name}
                  </h3>
                  <p className="text-[13px] text-[var(--muted)]">{col.line}</p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
