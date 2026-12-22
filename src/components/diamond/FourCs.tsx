import Image from "next/image";
import { TextRise } from "../home/Motion";
import { GemRule } from "./Ornaments";

const CS = [
  { title: "Carat", note: "More than just weight", image: "/diamonds/carat.jpg", alt: "Oval diamonds in a row on green velvet", detail: "The weight of a diamond. One carat is a fifth of a gram, and larger stones are rarer by far." },
  { title: "Cut", note: "Precision in every facet", image: "/diamonds/cut.jpg", alt: "Loose diamonds in several cuts", detail: "How well the facets are angled and polished to return light. It decides the sparkle more than any other C." },
  { title: "Colour", note: "The purest expression", image: "/diamonds/colour.jpg", alt: "A solitaire diamond ring among green leaves", detail: "Graded from D, entirely colourless, to Z. The less colour a white diamond holds, the rarer it is." },
  { title: "Clarity", note: "Flawless brilliance", image: "/diamonds/clarity.jpg", alt: "A diamond held in tweezers, catching the light", detail: "The tiny marks inside and on the surface, graded from Flawless down. Most are invisible without a loupe." },
];

/** The four C's, as four photographs with their names set over them and a line on what each one means. */
export function FourCs() {
  return (
    <section id="four-cs" className="scroll-mt-32 pb-8 pt-14 md:pb-10 md:pt-16">
      <div className="container-wide gutter">
        <TextRise className="text-center">
          <GemRule />
          <h2 className="mt-4 font-serif-display text-[clamp(24px,2.6vw,36px)] font-semibold uppercase tracking-[0.12em] text-[var(--emerald)]">
            The Four C&rsquo;s of a Brilliant Jewel
          </h2>
          <p className="mx-auto mt-3 max-w-[60ch] text-[16px] leading-[1.6] text-[var(--ink)]/85">
            The elements that define the beauty, rarity and enduring value of a diamond.
          </p>
        </TextRise>

        <ul className="mt-8 grid grid-cols-2 gap-x-1.5 gap-y-8 md:mt-10 lg:grid-cols-4">
          {CS.map((c) => (
            <li key={c.title} className="group">
              <div className="relative aspect-[227/242] overflow-hidden bg-[var(--emerald)]">
              <Image
                src={c.image}
                alt={c.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover object-top transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 via-45% to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-[var(--ivory)] md:p-6">
                <h3 className="font-serif-display text-[clamp(34px,3.6vw,52px)] font-medium leading-none">{c.title}</h3>
                <p className="mt-2 text-[14px] leading-snug text-[var(--ivory)]/90">{c.note}</p>
              </div>
              </div>
              <p className="mt-4 px-1 text-[14px] leading-[1.6] text-[var(--ink)]/80">{c.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
