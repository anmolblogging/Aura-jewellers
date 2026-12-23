import Image from "next/image";
import { productByName, rupees } from "@/lib/aura-data";
import { CircleLink } from "../CircleLink";
import { TextRise } from "../home/Motion";

const piece = (name: string, meta: string, story: string) => {
  const product = productByName(name);
  return { product, meta, title: name, story, pairs: `${rupees(product.now)} · was ${rupees(product.was)}` };
};

const PIECES = [
  piece(
    "Royal Tea Service",
    "SRV-01 · Serveware · Three-piece hallmarked set",
    "Made years ago in solid 925 sterling silver at our own benches, and kept in the vault since, so it reaches you as it left the workshop.",
  ),
  piece(
    "Radha Krishna Idol",
    "DIV-03 · Divinity · Chased solid bullion",
    "Chased by hand at the bench with hammer and punch, for the home shrine. Kept in cedar and flannel since the day it was made.",
  ),
  piece(
    "Horseshoe Photo Frame & Desk Clock",
    "DEC-02 · Art & Decor · Five-light ornate casting",
    "Hallmarked, assayed and recorded in our ledger. Nothing plated, nothing hollow, and priced at what it cost us then.",
  ),
  piece(
    "Victorian Spirit Kettle",
    "SRV-03 · Serveware · Lion head handle accents",
    "Ships fully insured, with its certificate of authenticity and presentation box. Once it's gone, it won't be restocked at this price.",
  ),
];


const num = (n: number) => String(n).padStart(2, "0");

/** Pieces from the Vault Release, as cards that stack one over another while scrolling. */
export function Vault() {
  return (
    <section id="vault" className="framer-paper scroll-mt-20 section-y">
      <div className="container-site gutter">
        <TextRise>
          <p className="t-kicker">The Vault Release</p>
          <h2 className="t-h2 mt-4">Crafted earlier. Priced then.</h2>
        </TextRise>

        <ol className="mt-head">
          {PIECES.map((p, i) => (
            <li
              key={p.title}
              id={`vault-${i + 1}`}
              className="sticky mb-[var(--grid-y)] last:mb-0"
              style={{ top: `calc(116px + ${i * 18}px)`, zIndex: i + 1 }}
            >
              <CircleLink
                href={p.product.href}
                data-cursor="view"
                returnTo={`/#vault-${i + 1}`}
                aria-label={`${p.title}: open this piece`}
                className="group panel grid gap-6 p-5 shadow-[0_-18px_40px_-28px_rgba(42,31,26,0.55)] md:grid-cols-[1fr_1.15fr] md:gap-10 md:p-8 transition-shadow duration-700 hover:shadow-[0_-18px_40px_-28px_rgba(42,31,26,0.55),0_24px_50px_-30px_rgba(42,31,26,0.55)]"
              >
                {/* Photograph */}
                <div className="frame-gold bg-[var(--ivory)] transition-colors duration-700 group-hover:border-[var(--gold)]">
                  <div className="relative aspect-[4/3] overflow-hidden md:aspect-[4/3.4]">
                    <Image src={p.product.image} alt={`${p.product.name}`} fill sizes="(min-width: 768px) 46vw, 100vw" className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]" />
                  </div>
                </div>

                {/* The story */}
                <div className="flex flex-col py-1 md:py-3">
                  <p className="font-serif-display text-[56px] font-light leading-none text-[var(--gold)] md:text-[76px]">{num(i + 1)}</p>
                  <p className="t-kicker mt-4">{p.meta}</p>
                  <h3 className="mt-3 ital-display text-[36px] leading-[1.02] md:text-[48px]">{p.title}</h3>
                  <p className="mt-5 max-w-[46ch] text-[16px] leading-[1.6] text-[var(--muted)]">{p.story}</p>
                  <p className="mt-6 border-t border-[var(--gold)]/40 pt-4 text-[13px] text-[var(--muted)]">
                    <span className="t-label mr-3 text-[var(--muted-2)]">Vault price</span>
                    {p.pairs}
                  </p>
                  <span className="mt-5 font-serif-display text-[17px] text-[var(--terracotta)] md:mt-auto">
                    <span className="group-hover:underline">View this piece</span>{" "}
                    <span className="inline-block transition-transform duration-500 group-hover:translate-x-1.5">→</span>
                  </span>
                </div>
              </CircleLink>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
