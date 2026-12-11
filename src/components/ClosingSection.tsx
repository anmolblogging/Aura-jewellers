"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { RevealText } from "./RevealText";
import { IMAGES, SALON_INFO } from "@/lib/aura-data";

export function ClosingSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section
      ref={containerRef}
      data-cursor="media"
      className="relative flex min-h-[58vh] w-full items-end overflow-hidden bg-[var(--bg-deep)] text-white"
    >
      <motion.div
        style={{ y }}
        className="pointer-events-none absolute inset-[-8%] z-0"
      >
        <img
          src={IMAGES.salonClosing}
          alt="The Aura salon in Jumeirah"
          className="h-full w-full object-cover"
        />
      </motion.div>

      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to top, rgba(10,9,8,0.78) 0%, rgba(10,9,8,0.34) 55%, rgba(10,9,8,0.18) 100%)",
        }}
      />

      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 py-10 md:px-10 md:py-14">
        <div className="max-w-2xl space-y-4">
          <p className="text-[12px] uppercase tracking-[0.16em] text-white/75">
            The salon
          </p>
          <RevealText
            as="h2"
            text="Visit us on Al Wasl Road."
            className="font-serif-display text-4xl sm:text-5xl md:text-[54px] leading-[1.08] text-white"
          />
          <p className="max-w-lg text-[15px] leading-relaxed text-white/85">
            Tea, a quiet room and every piece out of its case. Walk in, or book a
            time and we will prepare a selection for you.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-3">
            <Link
              href="/contact"
              className="btn-luxury inline-flex items-center justify-center bg-white px-6 py-3.5 text-[13px] tracking-[0.03em] text-[#141312] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-95"
            >
              Book a viewing
            </Link>
            <a
              href={SALON_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-white/35 px-6 py-3.5 text-[13px] tracking-[0.03em] text-white transition-colors duration-200 hover:bg-white hover:text-[#141312]"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
