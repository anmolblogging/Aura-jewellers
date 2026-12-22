import Image from "next/image";
import { productByName } from "@/lib/aura-data";
import { CircleLink } from "../CircleLink";
import { TextRise } from "../home/Motion";

const PIECES = [
  {
    product: productByName("Chandelier Drop Diamond Set"),
    meta: "Set · Necklace and earrings · Diamonds",
    title: "Chandelier Drop Set",
    story:
      "The piece a wedding look is built around. Pear-cut green stones and diamonds along a fine chain, gathering into a small chandelier drop, with earrings to match.",
    pairs: "A diamond bangle, a halo ring",
  },
  {
    product: productByName("Oval Halo Ring"),
    meta: "Ring · Halo · Diamonds and emerald",
    title: "Oval Halo Ring",
    story:
      "A green centre stone held in a crown of small diamonds, on a split band paved on both rows. Bright enough for an evening, quiet enough to wear every day.",
    pairs: "Diamond studs, a fine tennis bracelet",
  },
  {
    product: productByName("Round Halo Studs"),
    meta: "Earrings · Studs · Diamonds",
    title: "Round Halo Studs",
    story:
      "A round diamond ringed by a halo of smaller ones, so the pair looks larger than its carat weight. The studs most often asked for, alone or with a set.",
    pairs: "Any diamond pendant, a pavé band",
  },
  {
    product: productByName("Blue Bloom Diamond Set"),
    meta: "Set · Necklace and earrings",
    title: "Blue Bloom Set",
    story:
      "A floral pendant of deep blue stones framed in diamonds, on a fine chain, with the earrings to match. For receptions, festivals and the days after the wedding.",
    pairs: "Slim diamond bangles, a single ring",
  },
];


const num = (n: number) => String(n).padStart(2, "0");

/** Favourite pieces, as cards that stack one over another while scrolling. */
export function Vault() {
  return (
    <section id="vault" className="framer-paper scroll-mt-20 section-y">
      <div className="container-site gutter">
        <TextRise>
          <p className="t-kicker">Signature pieces</p>
          <h2 className="t-h2 mt-4">Favourites from the house</h2>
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
                    <span className="t-label mr-3 text-[var(--muted-2)]">Wear with</span>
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
