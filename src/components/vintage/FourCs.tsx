import Image from "next/image";
import { productByName } from "@/lib/aura-data";
import { SectionHeader } from "../home/SectionHeader";

const CS = [
  {
    title: "Carat",
    line: "More than just weight",
    copy: "How much a diamond weighs, and how that weight is carried in the setting so the stone looks its size.",
    piece: productByName("Round Halo Studs"),
  },
  {
    title: "Cut",
    line: "Precision in every facet",
    copy: "The angles that return the light. A well cut stone sparkles more than a larger one cut poorly.",
    piece: productByName("Emerald-Cut Halo Studs"),
  },
  {
    title: "Colour",
    line: "The purest expression",
    copy: "From icy white to warm, and the coloured stones we set beside the diamonds: emerald, ruby and sapphire.",
    piece: productByName("Oval Halo Ring"),
  },
  {
    title: "Clarity",
    line: "Flawless brilliance",
    copy: "What the loupe shows inside each stone. We tell you the grade of every diamond before you choose.",
    piece: productByName("Pear Halo Ring"),
  },
];

/** The four C's, each under a double gold rule with one photograph in a gold frame. */
export function FourCs() {
  return (
    <section id="four-cs" className="scroll-mt-20 bg-[var(--bg-soft)] section-y">
      <div className="container-site gutter">
        <SectionHeader
          kicker="Diamonds & Gemstones"
          deva="हीरा"
          title="The four C’s of a brilliant jewel"
          description="The elements that define the beauty, rarity and enduring value of a diamond."
        />

        <ul className="mt-head grid grid-cols-2 gap-grid lg:grid-cols-4">
          {CS.map((c) => (
            <li key={c.title} className="border-t-[3px] border-double border-[var(--gold)] pt-6">
              <div className="frame-gold bg-[var(--ivory)]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image src={c.piece.image} alt={`${c.piece.name}, showing ${c.title.toLowerCase()}`} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
                </div>
              </div>
              <h3 className="mt-5 font-serif-display text-[34px] leading-none text-[var(--ink)] md:text-[44px]">{c.title}</h3>
              <p className="t-label mt-3 text-[var(--terracotta)]">{c.line}</p>
              <p className="t-small mt-3 max-w-[34ch]">{c.copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
