import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TextRise } from "../home/Motion";

/** Opening: the title on warm cream at the left, the rings on stone fading in from the right. */
export function DiamondHero() {
  return (
    <section className="relative overflow-hidden bg-[var(--ivory)]">
      {/* The photograph, fading into the cream on its left edge */}
      <div className="absolute inset-y-0 right-0 hidden w-[68%] md:block">
        <Image src="/diamonds/hero-hd.jpg" alt="Emerald and ruby halo rings with sapphire earrings on a stone plinth" fill priority quality={90} sizes="68vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--ivory)] via-[var(--ivory)]/40 via-25% to-transparent to-55%" />
      </div>

      <div className="container-wide gutter relative">
        <TextRise className="flex max-w-[540px] flex-col justify-center py-14 md:min-h-[clamp(500px,42vw,640px)] md:py-16">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[var(--ink)]">Fine Diamonds &amp; Gemstones</p>
          <span aria-hidden="true" className="mt-3 block h-px w-[210px] bg-[var(--gold)]/80" />
          <h1 className="mt-6 font-serif-display text-[clamp(48px,6.2vw,88px)] font-medium leading-[0.98] text-[var(--emerald)]">
            A New
            <br />
            Expression
            <br />
            of Ambar
          </h1>
          <p className="mt-6 max-w-[34ch] font-serif-display text-[21px] italic leading-[1.35] text-[var(--ink)]">
            Where the brilliance of diamonds meets the character of colour.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/#collections" className="btn-solid">
              Explore the collection <ArrowRight className="h-4 w-4" strokeWidth={1.4} />
            </Link>
            <Link href="/#shapes" className="border-b border-[var(--gold)] pb-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--emerald)] transition-colors hover:text-[var(--gold)]">
              Shop by shape
            </Link>
          </div>
        </TextRise>
      </div>

      {/* On phones the photograph sits under the text */}
      <div className="relative aspect-[684/324] md:hidden">
        <Image src="/diamonds/hero-hd.jpg" alt="" fill quality={90} sizes="100vw" className="object-cover" />
      </div>
    </section>
  );
}
