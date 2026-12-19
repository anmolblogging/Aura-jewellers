"use client";

import { MessageCircle } from "lucide-react";
import { enquireHref } from "@/lib/aura-data";

export function WhatsAppFloat() {
  return (
    <a
      href={enquireHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-3 text-[12px] font-medium tracking-[0.04em] text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-0.5"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">Price on WhatsApp</span>
    </a>
  );
}
