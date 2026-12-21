"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A terracotta seal that follows the mouse over anything marked
 * data-cursor="view", reading देखें / View, like a stamp on a catalogue card.
 * The words can be changed per element with data-cursor-hi and data-cursor-en.
 * Only for a mouse: touch screens never see it.
 */
export function ViewCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState({ hi: "देखें", en: "View" });
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.documentElement.classList.add("has-view-cursor");

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = -200, y = -200; // where the mouse is
    let cx = x, cy = y; // where the seal is drawn, easing toward the mouse
    let active: Element | null = null;
    let raf = 0;

    const pick = (el: Element | null) => {
      const target = el?.closest('[data-cursor="view"]') ?? null;
      if (target === active) return;
      active = target;
      setOn(!!target);
      if (target instanceof HTMLElement) {
        setLabel({
          hi: target.dataset.cursorHi ?? "देखें",
          en: target.dataset.cursorEn ?? "View",
        });
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (cx < -100) { cx = x; cy = y; } // first move: start under the mouse, not flying in
      pick(e.target as Element);
    };
    // The page can scroll under a still mouse: look again at what is under it
    const onScroll = () => pick(document.elementFromPoint(x, y));
    const onLeave = () => pick(null);

    const tick = () => {
      const k = still ? 1 : 0.2;
      cx += (x - cx) * k;
      cy += (y - cy) * k;
      if (dot.current) dot.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("has-view-cursor");
    };
  }, []);

  return (
    <div ref={dot} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[90]">
      <div
        className={`view-cursor -ml-[56px] -mt-[56px] flex h-[112px] w-[112px] flex-col items-center justify-center rounded-full bg-[var(--terracotta)] text-[var(--ivory)] shadow-[0_18px_40px_-12px_rgba(42,31,26,0.45)] ${
          on ? "is-on" : ""
        }`}
      >
        <span className="font-deva text-[26px] leading-[1.1]">{label.hi}</span>
        <span className="mt-1.5 text-[10.5px] font-medium uppercase tracking-[0.22em]">{label.en}</span>
      </div>
    </div>
  );
}
