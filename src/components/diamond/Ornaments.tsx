/* Small gold ornaments for the Diamonds & Gemstones site: a lotus, a rule with a lotus at its centre, a leafy sprig, and the wordmark. */

/** A small open lotus, drawn in one gold line */
export function Lotus({ className = "h-4 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 22" fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18 2c3 4 3 10 0 16-3-6-3-12 0-16Z" />
      <path d="M18 18c-1-5-4-9-9-11 0 6 3 10 9 11Z" />
      <path d="M18 18c1-5 4-9 9-11 0 6-3 10-9 11Z" />
      <path d="M18 18C14 15 7 13 2 14c4 4 10 5 16 4Z" />
      <path d="M18 18c4-3 11-5 16-4-4 4-10 5-16 4Z" />
      <path d="M8 21h20" />
    </svg>
  );
}

/** A short gold rule either side of a lotus, set above a section title */
export function LotusRule({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-[var(--gold)] ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-[var(--gold)]/70 md:w-16" />
      <Lotus className="h-4 w-6" />
      <span className="h-px w-12 bg-[var(--gold)]/70 md:w-16" />
    </div>
  );
}

/** A leafy sprig in a fine gold line, for the margins */
export function Sprig({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  const leaves = [
    [30, 150, -35],
    [44, 128, 30],
    [38, 104, -40],
    [54, 84, 25],
    [48, 60, -45],
    [62, 42, 20],
    [60, 20, -30],
  ];
  return (
    <svg
      viewBox="0 0 100 190"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeLinecap="round"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      <path d="M20 188C30 150 40 110 50 80S62 30 66 6" />
      {leaves.map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path d="M0 0c6-8 16-10 24-8-4 8-14 12-24 8Z" />
          <path d="M0 0c8-3 15-5 22-7" opacity=".6" />
        </g>
      ))}
      <circle cx="66" cy="6" r="2" />
      <circle cx="74" cy="30" r="1.4" />
      <circle cx="28" cy="128" r="1.4" />
    </svg>
  );
}

/** The name, with the lotus above and "Diamonds & Gemstones" beneath */
export function Wordmark({ tone = "dark", size = "md" }: { tone?: "dark" | "light"; size?: "md" | "lg" }) {
  const light = tone === "light";
  return (
    <span className={`flex flex-col items-center leading-none ${light ? "text-[var(--ivory)]" : "text-[var(--emerald)]"}`}>
      <Lotus className={`mb-1 text-[var(--gold)] ${size === "lg" ? "h-[16px] w-[26px]" : "h-[13px] w-[21px]"}`} />
      <span
        className={`font-serif-display font-medium uppercase tracking-[0.08em] ${
          size === "lg" ? "text-[26px] md:text-[30px]" : "text-[22px] md:text-[26px]"
        }`}
      >
        Ambar House
      </span>
      <span className={`mt-1.5 text-[8.5px] font-medium uppercase tracking-[0.32em] md:text-[9px] ${light ? "text-[var(--gold-soft)]" : "text-[var(--ink)]/80"}`}>
        Diamonds &amp; Gemstones
      </span>
    </span>
  );
}

/** A brilliant-cut diamond seen from the side, in one gold line */
export function DiamondGlyph({ className = "h-4 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M8 2h14l6 7-13 13L2 9l6-7Z" />
      <path d="M2 9h26M8 2l3 7 4-7 4 7 3-7M11 9l4 13 4-13" />
    </svg>
  );
}

/** A short gold rule either side of a diamond, set above a section title */
export function GemRule({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-[var(--gold)] ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-[var(--gold)]/70 md:w-16" />
      <DiamondGlyph className="h-4 w-5" />
      <span className="h-px w-12 bg-[var(--gold)]/70 md:w-16" />
    </div>
  );
}
