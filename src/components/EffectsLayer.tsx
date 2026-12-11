"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

export function EffectsLayer() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Custom difference-blend cursor ring on desktop pointers
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const ring = ringRef.current;

    const handleMove = (e: MouseEvent) => {
      if (!ring || !isFinePointer) return;
      ring.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      const target = e.target as HTMLElement | null;
      const isMedia = Boolean(target?.closest("[data-cursor='media']"));
      ring.classList.toggle("fx-visible", true);
      ring.classList.toggle("fx-media", isMedia);
    };

    const handleLeave = () => {
      ring?.classList.remove("fx-visible", "fx-media");
    };

    if (isFinePointer) {
      window.addEventListener("mousemove", handleMove, { passive: true });
      document.addEventListener("mouseleave", handleLeave);
    }

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <>
      <div className="fx-grain" aria-hidden="true" />
      <div ref={ringRef} className="fx-ring" aria-hidden="true">
        <span className="fx-ring-label font-medium uppercase">View</span>
      </div>
    </>
  );
}
