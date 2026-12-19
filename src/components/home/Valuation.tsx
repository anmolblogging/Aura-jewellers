import Image from "next/image";
import { enquireHref, productByName } from "@/lib/aura-data";
import { SectionHeader } from "./SectionHeader";

const PHOTO = productByName("Royal Ruby Jhumka");

const TERMS = [
  { op: "", term: "Gold rate", note: "Today's 22K rate, per gram" },
  { op: "×", term: "Net gold weight", note: "The gold alone, in grams" },
  { op: "+", term: "Making charges", note: "The karigar's work" },
  { op: "+", term: "Stones and beads", note: "Rubies, emeralds, pearls, if any" },
  { op: "+", term: "Applicable tax", note: "As set by law" },
];

export function Valuation() {
  return (
    <section id="price-guide" className="scroll-mt-16 border-t border-[var(--border)] py-16 md:py-20">
      <div className="container-site gutter">
        <SectionHeader
          title={<span className="md:whitespace-nowrap">How a piece is valued</span>}
          description="Gold is priced every day, so we don't print prices on the site. Ask about any piece and we reply with today's price, with each line of the sum shown."
        />

        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12 md:items-stretch md:gap-8">
          {/* A piece, for scale. Stretches to the height of the slip beside it */}
          <div className="relative aspect-[4/5] overflow-hidden md:col-span-6 md:aspect-auto">
              <Image src={PHOTO.image} alt={`${PHOTO.name} in 22K gold`} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
            <p className="absolute bottom-5 left-5 text-[12px] font-light text-[var(--ivory)]/85 [text-shadow:0_1px_12px_rgba(20,12,9,0.6)]">{PHOTO.name}</p>
          </div>

          {/* The valuation, written out like the slip you receive */}
          <div className="flex flex-col bg-[var(--bg-soft)] px-6 py-8 md:col-span-6 md:col-start-7 md:px-12 md:py-12">
            <p className="t-label text-[var(--gold)]">The valuation</p>

            <ol className="mt-8 flex-1">
              {TERMS.map((t) => (
                <li
                  key={t.term}
                  className="grid grid-cols-[28px_1fr] items-baseline gap-x-4 border-t border-[var(--ink)]/12 py-5 md:grid-cols-[36px_1fr_auto] md:gap-x-6"
                >
                  <span className="font-serif-display text-[24px] leading-none text-[var(--gold)]" aria-hidden="true">
                    {t.op}
                  </span>
                  <span className="font-serif-display text-[24px] leading-tight md:text-[28px]">{t.term}</span>
                  <span className="col-start-2 mt-1 text-[13px] font-light text-[var(--muted)] md:col-start-3 md:mt-0 md:text-right">
                    {t.note}
                  </span>
                </li>
              ))}
              <li className="grid grid-cols-[28px_1fr] items-baseline gap-x-4 border-t-2 border-[var(--ink)] pt-6 md:grid-cols-[36px_1fr_auto] md:gap-x-6">
                <span className="font-serif-display text-[28px] leading-none text-[var(--burgundy)]" aria-hidden="true">=</span>
                <span className="font-serif-display text-[30px] leading-tight text-[var(--burgundy)] md:text-[36px]">Your price</span>
                <span className="col-start-2 mt-1 text-[13px] font-light text-[var(--muted)] md:col-start-3 md:mt-0 md:text-right">
                  Sent on WhatsApp, the same day
                </span>
              </li>
            </ol>

            <a href={enquireHref()} target="_blank" rel="noopener noreferrer" className="btn-solid mt-10 w-full">
              Ask for today&apos;s price
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
