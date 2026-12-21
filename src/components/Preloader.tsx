"use client";

import { useEffect, useState } from "react";
import { WORDMARK_GLYPHS, WORDMARK_VIEWBOX } from "@/lib/wordmark";
import { smoothScroll } from "./EffectsLayer";

/* Timings, in seconds: each letter is traced, then inked in */
const FIRST = 0.12;
const STAGGER = 0.09;
const INK_AFTER = 0.15;
const SWASH_AT = FIRST + STAGGER * WORDMARK_GLYPHS.length + 0.27;
const SUB_AT = SWASH_AT + 0.18;

const HOLD_MS = 2000; // the signature has its moment
const FADE_MS = 600;
const GIVE_UP_MS = 4500;

/* Set once the sheet has played: coming back to the homepage from another page
   (no reload) shows the page straight away. A reload starts the module afresh. */
let played = false;

/** To the very top of the page, past any #section in the address and Lenis's own target */
function toTop() {
  if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
  smoothScroll?.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
}

/**
 * The name, signed in brush on a terracotta sheet: every letter is outlined
 * and then filled, a gold swash runs beneath, and the sheet fades away.
 * Mounted on the homepage only, and plays only when the page is loaded or
 * reloaded; the page then starts from its first section.
 */
export function Preloader() {
  const [state, setState] = useState<"loading" | "leaving" | "done">(() => (played ? "done" : "loading"));

  useEffect(() => {
    if (played) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));

    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    toTop();
    const block = (e: Event) => e.preventDefault();
    window.addEventListener("wheel", block, { passive: false });
    window.addEventListener("touchmove", block, { passive: false });

    let left = false;
    const leave = () => {
      if (left) return;
      left = true;
      const wait = Math.max(0, (reduce ? 300 : HOLD_MS) - (performance.now() - start));
      later(() => {
        window.removeEventListener("wheel", block);
        window.removeEventListener("touchmove", block);
        played = true;
        toTop(); // in case the browser or a late image moved it
        setState("leaving");
        later(() => setState("done"), reduce ? 300 : FADE_MS);
      }, wait);
    };

    if (document.readyState === "complete") leave();
    else window.addEventListener("load", leave, { once: true });
    later(leave, GIVE_UP_MS);

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("load", leave);
      window.removeEventListener("wheel", block);
      window.removeEventListener("touchmove", block);
    };
  }, []);

  if (state === "done") return null;

  return (
    <div
      data-state={state}
      role="status"
      aria-label="Loading Ambar House"
      className="preloader fixed inset-0 z-[90] grid place-items-center bg-[var(--terracotta)]"
    >
      <div aria-hidden="true" className="preloader-grain absolute inset-0" />

      <svg aria-hidden="true" viewBox={WORDMARK_VIEWBOX} className="relative w-[min(86vw,820px)] overflow-visible">
        {WORDMARK_GLYPHS.map((d, i) => {
          const at = FIRST + STAGGER * i;
          return (
            <g key={i}>
              <path d={d} pathLength={1} className="preloader-stroke" style={{ animationDelay: `${at}s` }} />
              <path d={d} className="preloader-ink" style={{ animationDelay: `${at + INK_AFTER}s` }} />
            </g>
          );
        })}
        <path
          d="M0 44C250 60 600 40 990 20C958 33 914 50 860 54"
          pathLength={1}
          className="preloader-swash"
          style={{ animationDelay: `${SWASH_AT}s` }}
        />
        <text
          x="501"
          y="108"
          textAnchor="middle"
          className="preloader-sub"
          style={{ animationDelay: `${SUB_AT}s` }}
        >
          HANDCRAFTED · 22K GOLD · HALLMARKED
        </text>
      </svg>
    </div>
  );
}
