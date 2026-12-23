import { CircleLink } from "../CircleLink";

/* Line drawings in the manner of an old jeweller's catalogue: rose line, gold accents */
const ROSE = "#dda9a2";
const GOLD = "#c9a24f";

function Scales() {
  return (
    <svg viewBox="0 0 120 100" fill="none" strokeWidth="1.1" strokeLinecap="round" className="h-[92px] w-[110px]" aria-hidden="true">
      <g stroke={ROSE}>
        <path d="M60 14v66M48 92h24M52 92c0-6 3-12 8-12s8 6 8 12" />
        <path d="M18 24h84" />
        <path d="M18 24 6 58M18 24l12 34M102 24 90 58M102 24l12 34" />
        <path d="M4 58c2 8 8 12 14 12s12-4 14-12ZM88 58c2 8 8 12 14 12s12-4 14-12Z" />
      </g>
      <g stroke={GOLD}>
        <circle cx="60" cy="10" r="3.5" />
        <circle cx="60" cy="24" r="2.5" />
        <path d="M12 63h12M96 63h12" />
      </g>
    </svg>
  );
}

function Paisley() {
  return (
    <svg viewBox="0 0 100 100" fill="none" strokeWidth="1.1" strokeLinecap="round" className="h-[92px] w-[92px]" aria-hidden="true">
      <g stroke={ROSE}>
        <path d="M58 8c-4 10 6 14 6 30 0 22-16 50-34 50C16 88 8 78 8 64c0-20 22-30 38-40 8-5 10-10 12-16Z" />
        <path d="M54 22c0 8 2 12 2 20 0 18-12 38-26 38-9 0-14-6-14-14 0-14 16-22 28-30 6-4 9-9 10-14Z" />
        <path d="M46 30c-2 6-8 10-14 14M50 40c-2 6-8 12-14 16" />
      </g>
      <g stroke={GOLD}>
        <circle cx="30" cy="66" r="6" />
        <circle cx="30" cy="66" r="1.6" />
        <path d="M64 6l4-4M66 12h5" />
      </g>
    </svg>
  );
}

function Kundan() {
  const petals = Array.from({ length: 8 }, (_, k) => k * 45);
  return (
    <svg viewBox="0 0 100 100" fill="none" strokeWidth="1.1" strokeLinecap="round" className="h-[92px] w-[92px]" aria-hidden="true">
      <g stroke={ROSE}>
        {petals.map((a) => (
          <path key={a} d="M50 50c-6-8-6-20 0-30 6 10 6 22 0 30Z" transform={`rotate(${a} 50 50) translate(0 -6)`} />
        ))}
        <circle cx="50" cy="50" r="15" />
      </g>
      <g stroke={GOLD}>
        <circle cx="50" cy="50" r="9" />
        <path d="M46 46l8 8M54 46l-8 8" strokeWidth="0.8" />
        <path d="M50 4v4M50 92v4" />
      </g>
    </svg>
  );
}

function Seal() {
  return (
    <svg viewBox="0 0 100 100" fill="none" strokeWidth="1.1" strokeLinecap="round" className="h-[92px] w-[92px]" aria-hidden="true">
      <g stroke={ROSE}>
        <circle cx="50" cy="42" r="30" />
        <circle cx="50" cy="42" r="24" strokeDasharray="2 3" />
        <path d="M34 68 26 94l10-6 6 8 6-24M66 68l8 26-10-6-6 8-6-24" />
      </g>
      <g stroke={GOLD}>
        <path d="M38 42h24M41 35h18M41 49h18" />
        <circle cx="50" cy="42" r="3" />
      </g>
    </svg>
  );
}

const PARTS = [
  {
    art: Kundan,
    title: "Chased by hand",
    text: "Shaped and detailed at the bench with hammer and punch. No machine stamping, no die-casting in bulk.",
    lines: ["Hammer & punch", "One piece at a time", "At our own benches"],
  },
  {
    art: Paisley,
    title: "Solid 925 sterling",
    text: "Every piece is hallmarked and assayed. Nothing plated, nothing hollow.",
    lines: ["Assay hallmarked", "Nothing plated", "Nothing hollow"],
  },
  {
    art: Scales,
    title: "Stored, not displayed",
    text: "Kept in cedar and flannel since the day it was made, so the surface is as it left the workshop.",
    lines: ["Cedar & flannel", "Never on display", "As it left the workshop"],
  },
  {
    art: Seal,
    title: "The presentation box",
    text: "Ships fully insured, with its certificate of authenticity, in our velvet-lined presentation case.",
    lines: ["Certificate of authenticity", "Fully insured", "Velvet & cedar casing"],
  },
];



/**
 * A legacy of art in silver, as a dark catalogue page: four parts of the craft, each
 * with its own small line drawing, ruled off like columns in a ledger.
 */
export function PriceStamp() {
  return (
    <section id="price-guide" className="scroll-mt-20 bg-[var(--slate)] section-y text-[var(--ivory)]">
      <div className="container-site gutter">
        <div className="grid gap-5 md:grid-cols-12 md:items-end md:gap-x-[var(--grid-x)]">
          <div className="md:col-span-8">
            <p className="t-kicker text-[var(--rose)]">How we make it</p>
            <h2 className="ital-display mt-4 text-[clamp(40px,5.4vw,76px)] leading-[1]">
              A legacy of art in silver
            </h2>
          </div>
          <p className="max-w-[44ch] text-[16px] leading-[1.6] text-[var(--ivory)]/70 md:col-span-4 md:pb-2">
            For over 150 years we&apos;ve worked the same way: slowly, by hand, one piece at a time.
            The methods haven&apos;t changed much, and we don&apos;t want them to.
          </p>
        </div>

        <div className="mt-head grid gap-grid sm:grid-cols-2 lg:grid-cols-4">
          {PARTS.map(({ art: Art, title, text, lines }) => (
            <article key={title} className="border-t border-[var(--ivory)]/20 pt-8">
              <Art />
              <h3 className="mt-6 font-serif-display text-[28px] font-[350] leading-tight">{title}</h3>
              <p className="mt-4 max-w-[34ch] text-[16px] leading-[1.6] text-[var(--ivory)]/70">{text}</p>
              <ul className="mt-6 space-y-3">
                {lines.map((l) => (
                  <li key={l} className="t-label text-[var(--rose)]">
                    {l}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-block flex flex-wrap items-baseline justify-between gap-4 border-t border-[var(--ivory)]/20 pt-8">
          <p className="font-serif-display text-[22px] font-[300] text-[var(--ivory)]/85">
            Once these are gone, <span className="text-[var(--rose)]">they&apos;re gone.</span>
          </p>
          <CircleLink href="/#shop" className="font-serif-display text-[20px] text-[var(--rose)] hover:underline">
            Shop the collection →
          </CircleLink>
        </div>
      </div>
    </section>
  );
}
