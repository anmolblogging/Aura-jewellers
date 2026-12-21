"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** The live Lenis instance, so page changes can reset its scroll target. */
export let smoothScroll: Lenis | null = null;

/** Smooth wheel scrolling across the site. */
export function EffectsLayer() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    smoothScroll = lenis;

    // <html> is fixed at viewport height (h-full), so Lenis's own resize
    // watcher never sees the page grow as images load. Watch <body> instead,
    // otherwise the scroll limit stays short and the footer is cut off.
    const ro = new ResizeObserver(() => lenis.resize());
    ro.observe(document.body);
    const onLoad = () => lenis.resize();
    window.addEventListener("load", onLoad);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("load", onLoad);
      lenis.destroy();
      if (smoothScroll === lenis) smoothScroll = null;
    };
  }, []);

  return null;
}
