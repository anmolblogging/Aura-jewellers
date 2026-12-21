import Image from "next/image";
import { productByName } from "@/lib/aura-data";
import { CircleLink } from "../CircleLink";
import { TextRise } from "../home/Motion";

const PIECES = [
  {
    product: productByName("Statement Bridal Gold Necklace"),
    meta: "Bridal · Necklace · 22K",
    title: "Statement Bridal Necklace",
    story:
      "The piece a bridal set is built around. Layered rows of carved gold that sit from the collarbone down, heavy enough to feel like an heirloom and balanced so it can be worn through a long ceremony.",
    pairs: "A long haar beneath, chaand balis, carved bangles",
  },
  {
    product: productByName("Antique Deity Haar"),
    meta: "Temple · Rani haar · 22K",
    title: "Antique Deity Haar",
    story:
      "Carved panels of temple deities strung into a long haar, finished in the dark antique gold of old family pieces. Worn alone, or layered under a choker for the wedding day.",
    pairs: "A hasli choker, temple jhumkas",
  },
  {
    product: productByName("Royal Ruby Jhumka"),
    meta: "Earrings · Jhumka · 22K",
    title: "Royal Ruby Jhumka",
    story:
      "A carved stud set with a single ruby, a domed jhumka below and a fringe of gold beads that moves as you do. The pair most often asked for, alone or with a set.",
    pairs: "Any temple necklace, a ruby ring",
  },
  {
    product: { ...productByName("Blue Bloom Necklace Set"), image: "/products/sets/set-7/01.jpg" },
    meta: "Set · Necklace and earrings",
    title: "Blue Bloom Set",
    story:
      "A floral pendant of deep blue stones on a fine chain, with the earrings to match. Lighter than temple work, for receptions, festivals and the days after the wedding.",
    pairs: "Slim bangles, a single ring",
  },
];

const num = (n: number) => String(n).padStart(2, "0");

/** Favourite pieces, as cards that stack one over another while scrolling. */
export function Vault() {
  return (
    <section id="vault" className="framer-paper scroll-mt-20 section-y">
      <div className="container-site gutter">
        <TextRise>
          <h2 className="t-h2">Favourites from the house</h2>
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
                  <span className="mt-5 font-serif-display text-[17px] italic text-[var(--terracotta)] md:mt-auto">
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
