"use client";

import { motion } from "framer-motion";

interface RevealTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export function RevealText({
  text,
  as: Tag = "p",
  className = "",
  delay = 0,
  stagger = 0.035,
  immediate = false,
}: RevealTextProps) {
  const words = text.split(" ");

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-clip align-top py-[0.12em] -my-[0.12em] mr-[0.26em] last:mr-0"
        >
          {immediate ? (
            <motion.span
              className="inline-block"
              initial={{ y: "115%" }}
              animate={{ y: "0%" }}
              transition={{
                duration: 0.9,
                ease: EASE_OUT_EXPO,
                delay: delay + idx * stagger,
              }}
            >
              {word}
            </motion.span>
          ) : (
            <motion.span
              className="inline-block"
              initial={{ y: "115%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.9,
                ease: EASE_OUT_EXPO,
                delay: delay + idx * stagger,
              }}
            >
              {word}
            </motion.span>
          )}
        </span>
      ))}
    </Tag>
  );
}
