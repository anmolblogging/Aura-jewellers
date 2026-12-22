import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CircleLink } from "../CircleLink";
import { TextRise } from "../home/Motion";
import { Sprig } from "./Ornaments";

/** Craftsmanship: the setter at work on the left, an emerald panel on the right. */
export function DiamondCraft() {
  return (
    <section id="about" className="scroll-mt-24 grid md:grid-cols-[49%_51%]">
      <div className="relative aspect-[498/180] md:aspect-auto md:min-h-[clamp(340px,30vw,440px)]">
        <Image
          src="/diamonds/craft.jpg"
          alt="An emerald and diamond flower brooch being set with tweezers"
          fill
          sizes="(min-width: 768px) 49vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="relative overflow-hidden bg-[var(--emerald)] text-[var(--ivory)]">
        <Sprig className="pointer-events-none absolute -right-3 bottom-0 h-[230px] w-[120px] text-[var(--gold)]/60" flip />
        <TextRise className="relative px-[var(--gutter)] py-14 md:px-14 md:py-20 lg:px-20">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--ivory)]/90">Craftsmanship</p>
          <h2 className="mt-3 font-serif-display text-[clamp(36px,3.6vw,52px)] font-medium leading-[1.05]">Crafted With Intention</h2>
          <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.6] text-[var(--ivory)]/85">
            Every piece begins with an appreciation for detail. From the placement of every stone to the balance of colour, proportion and form, each element is
            carefully considered.
          </p>
          <CircleLink
            href="/contact"
            className="mt-7 inline-flex h-11 items-center gap-3 border border-[var(--gold-soft)] px-5 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--ivory)] transition-colors duration-500 hover:bg-[var(--gold-soft)] hover:text-[var(--emerald)]"
          >
            Discover Ambar House <ArrowRight className="h-4 w-4" strokeWidth={1.4} />
          </CircleLink>
        </TextRise>
      </div>
    </section>
  );
}
