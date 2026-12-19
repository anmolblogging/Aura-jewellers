"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { enquireHref } from "@/lib/aura-data";

/** Small WhatsApp button shown between the hero and the footer. */
export function WhatsAppFloat() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.8;
      const footer = document.querySelector("footer");
      const atFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight - 80 : false;
      setShow(pastHero && !atFooter);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={enquireHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      className={`fixed bottom-5 right-5 z-40 flex h-12 items-center gap-2.5 bg-[var(--burgundy)] px-5 text-[var(--ivory)] transition-[opacity,transform,background-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--espresso)] md:bottom-8 md:right-8 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
      <span className="t-label hidden sm:inline">WhatsApp</span>
    </a>
  );
}
