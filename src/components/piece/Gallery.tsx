"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type Shot = { src: string; caption: string };

const LOUPE = 180; // diameter, px
const ZOOM = 2.4;

/**
 * The photographs of one piece on a parchment mat. Hovering the photograph
 * (on a desktop) shows it under a jeweller's loupe; on a set, the small
 * plates below change the view. Opens on the view named in #view-N.
 */
export function Gallery({ name, images }: { name: string; images: Shot[] }) {
  const [index, setIndex] = useState(0);
  const [loupe, setLoupe] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const m = window.location.hash.match(/^#view-(\d+)$/);
    if (m) {
      const i = Number(m[1]) - 1;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- the hash is only known in the browser
      if (i >= 0 && i < images.length) setIndex(i);
    }
  }, [images.length]);

  const go = (i: number) => setIndex((i + images.length) % images.length);
  const shot = images[index];

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !stage.current) return;
    const r = stage.current.getBoundingClientRect();
    setLoupe({ x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height });
  };

  return (
    <div>
      <div className="frame-gold">
        <div
          ref={stage}
          onPointerMove={onMove}
          onPointerLeave={() => setLoupe(null)}
          className="relative aspect-[4/5] cursor-crosshair overflow-hidden bg-[var(--champagne)]"
        >
          {images.map((s, i) => (
            <Image
              key={s.src}
              src={s.src}
              alt={`${name}: ${s.caption}`}
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 52vw, 100vw"
              className={`object-cover transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${i === index ? "opacity-100" : "opacity-0"}`}
            />
          ))}

          {loupe && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-10 hidden rounded-full border border-[var(--gold)] shadow-[0_0_0_5px_rgba(242,232,213,0.85),0_0_0_6px_rgba(169,126,47,0.6),0_18px_40px_-12px_rgba(42,31,26,0.6)] md:block"
              style={{
                width: LOUPE,
                height: LOUPE,
                left: loupe.x - LOUPE / 2,
                top: loupe.y - LOUPE / 2,
                backgroundImage: `url(${shot.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: `${loupe.w * ZOOM}px ${loupe.h * ZOOM}px`,
                backgroundPosition: `${-(loupe.x * ZOOM - LOUPE / 2)}px ${-(loupe.y * ZOOM - LOUPE / 2)}px`,
              }}
            />
          )}
        </div>
      </div>

      {/* Caption, like the line under a plate in an old catalogue */}
      <div className="mt-3 flex items-baseline justify-between gap-4 text-[var(--muted)]">
        <p className="font-serif-display text-[15px] italic">
          {images.length > 1 && <span className="mr-2 not-italic text-[var(--gold)]">Plate {index + 1}.</span>}
          {shot.caption}
        </p>
        <p className="t-label hidden shrink-0 text-[9px] text-[var(--muted-2)] md:block">Hover to look closer</p>
      </div>

      {images.length > 1 && (
        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous view"
            className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--gold)]/50 font-serif-display text-[18px] text-[var(--muted)] transition-colors hover:border-[var(--burgundy)] hover:text-[var(--ink)] sm:flex"
          >
            ←
          </button>
          <ul className="no-scrollbar flex flex-1 gap-2.5 overflow-x-auto">
            {images.map((s, i) => (
              <li key={s.src} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`View ${i + 1}: ${s.caption}`}
                  aria-current={i === index}
                  className={`block cursor-pointer border p-[3px] transition-colors duration-500 ${
                    i === index ? "border-[var(--burgundy)] bg-[var(--bg-soft)]" : "border-[var(--gold)]/35 hover:border-[var(--gold)]"
                  }`}
                >
                  <span className="relative block h-[76px] w-[62px] overflow-hidden">
                    <Image src={s.src} alt="" fill sizes="62px" className={`object-cover transition-opacity ${i === index ? "" : "opacity-70"}`} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next view"
            className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--gold)]/50 font-serif-display text-[18px] text-[var(--muted)] transition-colors hover:border-[var(--burgundy)] hover:text-[var(--ink)] sm:flex"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
