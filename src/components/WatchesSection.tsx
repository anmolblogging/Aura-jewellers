"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { RevealText } from "./RevealText";
import { WATCHES, IMAGES } from "@/lib/aura-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function WatchesSection() {
  return (
    <section
      id="watches"
      className="relative overflow-hidden bg-[var(--bg-deep)] py-12 md:py-16 text-[var(--on-deep)]"
    >
      {/* Subtle rotating watch dial bezel motif */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -left-48 top-1/2 -translate-y-1/2 h-[540px] w-[540px] rounded-full border border-white/[0.05] flex items-center justify-center"
      >
        <div className="h-[400px] w-[400px] rounded-full border border-dashed border-white/[0.06]" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Left Content */}
          <div className="lg:col-span-6 flex flex-col">
            <p className="text-[12px] uppercase tracking-[0.16em] text-white/60">
              Watches
            </p>
            <RevealText
              as="h2"
              text="Independent watches, made in series of thirty"
              className="mt-3 font-serif-display text-3xl sm:text-4xl md:text-[42px] leading-[1.15] text-white"
            />
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/75">
              Two models, assembled for us by a maker in the Jura, with dials
              turned by hand and no name on the face.
            </p>

            {/* Watch Rows */}
            <div className="mt-8 divide-y divide-white/15 border-t border-b border-white/15">
              {WATCHES.map((watch, idx) => (
                <motion.div
                  key={watch.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.7, ease: EASE, delay: idx * 0.1 }}
                  className="flex items-baseline justify-between gap-4 py-6 transition-all duration-300 hover:pl-2"
                >
                  <div className="space-y-1">
                    <h3 className="font-serif-display text-xl text-white">
                      {watch.name}
                    </h3>
                    <p className="text-[13px] text-white/65">{watch.material}</p>
                  </div>
                  <span className="text-[14px] text-white/90 tabular-nums shrink-0">
                    {watch.price}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center border border-white/30 px-6 py-3.5 text-[13px] tracking-[0.03em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#131211]"
              >
                Explore watches
              </Link>
            </div>
          </div>

          {/* Right Wrist Photo */}
          <motion.div
            initial={{ opacity: 0, y: 24, clipPath: "inset(8% 0 0 0)" }}
            whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="lg:col-span-6"
          >
            <div
              data-cursor="media"
              className="group relative aspect-[4/5] w-full overflow-hidden bg-black/40"
            >
              <img
                src={IMAGES.watchesWrist}
                alt="The Sahil automatic on the wrist"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
