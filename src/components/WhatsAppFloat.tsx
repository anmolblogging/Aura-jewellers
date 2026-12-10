"use client";

import { MessageCircle } from "lucide-react";
import { SALON_INFO } from "@/lib/aura-data";

export function WhatsAppFloat() {
  return (
    <a
      href={SALON_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 py-2.5 text-[12px] tracking-[0.03em] shadow-lg backdrop-blur-md transition-transform duration-300 hover:-translate-y-0.5"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bg) 90%, transparent)",
        color: "var(--ink)",
      }}
    >
      <MessageCircle className="h-3.5 w-3.5 text-[var(--accent)]" />
      <span>WhatsApp the salon</span>
    </a>
  );
}
