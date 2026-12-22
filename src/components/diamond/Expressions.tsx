import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { TextRise } from "../home/Motion";
import { Sprig } from "./Ornaments";

const KINDS = [
  {
    title: "Rings",
    copy: "Solitaires, halos and bands where the diamond leads and colour follows.",
    image: "/diamonds/catalogue/1H2A0799.jpg",
    alt: "An oval halo ring with a green centre stone",
    href: "#shop-rings",
  },
  {
    title: "Earrings",
    copy: "Diamond studs, clusters and drops, from everyday brilliance to evening light.",
    image: "/diamonds/catalogue/1H2A0370.jpg",
    alt: "Emerald-cut halo stud earrings",
    href: "#shop-earrings",
  },
  {
    title: "Necklaces",
    copy: "Diamond pendants and rivières where diamonds and gemstones take centre stage.",
    image: "/diamonds/catalogue/1H2A0316.jpg",
    alt: "A diamond swan pendant with matching earrings",
    href: "#shop-necklaces",
  },
];

/** The collection by kind: three arched cards, each opening that part of the collection below. */
export function Expressions() {
  return (
    <section id="collections" className="relative scroll-mt-32 overflow-hidden pb-14 pt-10 md:pb-20 md:pt-14">
      <Sprig className="pointer-events-none absolute -left-2 top-[34%] hidden h-[220px] w-[110px] text-[var(--gold)]/70 lg:block" />

      <div className="container-wide gutter relative">
        <TextRise className="text-center">
          <div className="flex items-center justify-center gap-5 md:gap-8">
            <span aria-hidden="true" className="h-px w-10 bg-[var(--gold)]/80 md:w-16" />
            <h2 className="font-serif-display text-[clamp(36px,4vw,56px)] font-medium leading-none text-[var(--emerald)]">Find Your Expression</h2>
            <span aria-hidden="true" className="h-px w-10 bg-[var(--gold)]/80 md:w-16" />
          </div>
          <p className="mt-4 text-[16px] text-[var(--ink)]/85">Explore the world of Ambar House Diamonds &amp; Gemstones.</p>
        </TextRise>

        <ul className="mt-8 grid gap-5 md:mt-10 md:grid-cols-3 md:gap-4 lg:px-[3%]">
          {KINDS.map((k) => (
            <li key={k.title}>
              <a
                href={k.href}
                className="group flex h-full flex-col overflow-hidden rounded-t-[50%_22%] rounded-b-[28px] border border-[var(--gold)]/70 bg-[var(--ivory)] p-[5px] shadow-[0_18px_40px_-32px_rgba(15,59,43,0.6)]"
              >
                <div className="relative aspect-[282/150] overflow-hidden rounded-t-[50%_24%]">
                  <Image
                    src={k.image}
                    alt={k.alt}
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="object-cover object-[50%_55%] transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col items-center px-6 pb-6 pt-4 text-center">
                  <h3 className="font-serif-display text-[22px] font-semibold uppercase tracking-[0.12em] text-[var(--ink)]">{k.title}</h3>
                  <p className="mt-2 max-w-[32ch] text-[15px] leading-[1.5] text-[var(--ink)]/80">{k.copy}</p>
                  <span className="mt-auto inline-flex items-center gap-3 pt-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--ink)]">
                    <span className="border-b border-[var(--ink)]/50 pb-0.5 transition-colors group-hover:border-[var(--gold)] group-hover:text-[var(--emerald)]">
                      Explore {k.title}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.4} />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
