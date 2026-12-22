import { ArrowRight } from "lucide-react";
import { enquireHref } from "@/lib/aura-data";
import { TextRise } from "../home/Motion";
import { GemRule } from "./Ornaments";

/* Each cut seen from above, drawn in a fine gold line: the outline, the table and a few facets. */
const SHAPES: { name: string; note: string; d: string }[] = [
  {
    name: "Round",
    note: "The most brilliant",
    d: "M30 6a24 24 0 1 1 0 48 24 24 0 1 1 0-48Z M30 18l8.5 3.5L42 30l-3.5 8.5L30 42l-8.5-3.5L18 30l3.5-8.5Z M30 6v12M47 13l-8.5 8.5M54 30H42M47 47l-8.5-8.5M30 54V42M13 47l8.5-8.5M6 30h12M13 13l8.5 8.5",
  },
  {
    name: "Oval",
    note: "Long and graceful",
    d: "M30 4c11 0 18 12 18 26S41 56 30 56 12 44 12 30 19 4 30 4Z M30 16c5 0 8 6 8 14s-3 14-8 14-8-6-8-14 3-14 8-14Z M30 4v12M30 56V44M12 30h10M48 30H38M17 12l7 7M43 12l-7 7M17 48l7-7M43 48l-7-7",
  },
  {
    name: "Emerald",
    note: "Clean, stepped facets",
    d: "M20 4h20l8 8v36l-8 8H20l-8-8V12Z M23 10h14l5 5v30l-5 5H23l-5-5V15Z M26 16h8l2 2v24l-2 2h-8l-2-2V18Z M20 4l3 6M40 4l-3 6M48 12l-6 3M12 12l6 3M48 48l-6-3M12 48l6-3M20 56l3-6M40 56l-3-6",
  },
  {
    name: "Pear",
    note: "A drop of light",
    d: "M30 4c6 10 18 22 18 34a18 18 0 0 1-36 0C12 26 24 14 30 4Z M30 20c3 6 9 12 9 19a9 9 0 0 1-18 0c0-7 6-13 9-19Z M30 4v16M12 38h9M48 38h-9M30 56v-8M17 51l7-6M43 51l-7-6",
  },
  {
    name: "Cushion",
    note: "Soft, romantic corners",
    d: "M16 6h28c6 0 10 4 10 10v28c0 6-4 10-10 10H16c-6 0-10-4-10-10V16c0-6 4-10 10-10Z M22 17h16l5 5v16l-5 5H22l-5-5V22Z M8 9l14 8M52 9l-14 8M8 51l14-8M52 51l-14-8M30 6v11M30 54V43M6 30h11M54 30H43",
  },
  {
    name: "Princess",
    note: "Sharp and modern",
    d: "M6 6h48v48H6Z M18 18h24v24H18Z M6 6l12 12M54 6L42 18M6 54l12-12M54 54L42 42M30 6v12M30 54V42M6 30h12M54 30H42M18 18l12 12 12-12M18 42l12-12 12 12",
  },
  {
    name: "Marquise",
    note: "Elongates the hand",
    d: "M30 3c12 9 18 18 18 27S42 48 30 57C18 48 12 39 12 30S18 12 30 3Z M30 16c5 4 8 9 8 14s-3 10-8 14c-5-4-8-9-8-14s3-10 8-14Z M30 3v13M30 57V44M12 30h10M48 30H38",
  },
  {
    name: "Heart",
    note: "Given with meaning",
    d: "M30 54C18 44 6 34 6 21 6 12 12 6 19 6c5 0 9 3 11 7 2-4 6-7 11-7 7 0 13 6 13 15 0 13-12 23-24 33Z M30 44c-6-5-13-11-13-19 0-5 3-8 7-8 3 0 5 2 6 4 1-2 3-4 6-4 4 0 7 3 7 8 0 8-7 14-13 19Z M30 13v8M30 54V44M6 21h11M54 21H43",
  },
];

/** Shop by shape: the eight classic cuts, each opening a WhatsApp enquiry, then the bespoke solitaire. */
export function Shapes() {
  return (
    <section id="shapes" className="scroll-mt-24 bg-[var(--bg-soft)] py-14 md:py-20">
      <div className="container-wide gutter">
        <TextRise className="text-center">
          <GemRule />
          <h2 className="mt-4 font-serif-display text-[clamp(36px,4vw,56px)] font-medium leading-none text-[var(--emerald)]">Shop by Shape</h2>
          <p className="mx-auto mt-4 max-w-[56ch] text-[16px] leading-[1.6] text-[var(--ink)]/85">
            Eight classic cuts, each with its own way of holding the light. Choose the one that speaks to you.
          </p>
        </TextRise>

        <ul className="mt-10 grid grid-cols-2 gap-px bg-[var(--gold)]/30 sm:grid-cols-4 md:mt-12 lg:grid-cols-8">
          {SHAPES.map((s) => (
            <li key={s.name} className="bg-[var(--bg-soft)]">
              <a
                href={enquireHref(`${s.name.toLowerCase()} cut diamonds`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col items-center px-3 py-8 text-center transition-colors duration-500 hover:bg-[var(--ivory)]"
              >
                <svg
                  viewBox="0 0 60 60"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.9"
                  strokeLinejoin="round"
                  className="h-16 w-16 text-[var(--gold)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-110"
                  aria-hidden="true"
                >
                  <path d={s.d} />
                </svg>
                <span className="mt-5 font-serif-display text-[22px] font-semibold text-[var(--ink)]">{s.name}</span>
                <span className="mt-1 text-[13px] text-[var(--muted)]">{s.note}</span>
              </a>
            </li>
          ))}
        </ul>

        {/* Bespoke solitaire */}
        <TextRise className="mt-12 flex flex-col items-start gap-6 border border-[var(--gold)]/60 bg-[var(--ivory)] p-7 shadow-[inset_0_0_0_5px_var(--ivory),inset_0_0_0_6px_rgba(176,138,62,0.35)] md:mt-14 md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--gold)]">Bespoke solitaires</p>
            <p className="mt-3 font-serif-display text-[clamp(28px,2.8vw,38px)] font-medium leading-[1.1] text-[var(--emerald)]">Design your own diamond ring</p>
            <p className="mt-2 max-w-[60ch] text-[15px] leading-[1.6] text-[var(--ink)]/80">
              Tell us the shape, the size and the setting you have in mind, and we will show you stones to choose from.
            </p>
          </div>
          <a href={enquireHref("a bespoke solitaire")} target="_blank" rel="noopener noreferrer" className="btn-solid shrink-0">
            Start your solitaire <ArrowRight className="h-4 w-4" strokeWidth={1.4} />
          </a>
        </TextRise>
      </div>
    </section>
  );
}
