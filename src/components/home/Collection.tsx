import Image from "next/image";
import Link from "next/link";
import { CATEGORY_INDEX, CATEGORY_LABELS, PRODUCTS, type Category } from "@/lib/aura-data";
import { MaskReveal } from "./Motion";
import { SectionHeader } from "./SectionHeader";

/**
 * Desktop composition on a 12-column grid. Each entry sets the columns it
 * spans, its image proportion and how far it drops below the row line, so
 * the six categories read as an arranged spread rather than a grid of cards.
 */
const LAYOUT: Record<Category, { cls: string; ratio: string; reveal?: boolean }> = {
  // Row 1: the two bridal categories, large
  necklaces: { cls: "row-start-1 col-start-1 col-span-6", ratio: "aspect-[4/5]", reveal: true },
  haars: { cls: "row-start-1 col-start-8 col-span-5 mt-40", ratio: "aspect-[3/4]", reveal: true },
  // Row 2: a small square against a wide landscape
  earrings: { cls: "row-start-2 col-start-2 col-span-3 mt-4", ratio: "aspect-square" },
  bangles: { cls: "row-start-2 col-start-6 col-span-7 mt-28", ratio: "aspect-[16/10]" },
  // Row 3: a portrait against a landscape, offset
  rings: { cls: "row-start-3 col-start-3 col-span-3 mt-4", ratio: "aspect-[4/5]" },
  bracelets: { cls: "row-start-3 col-start-8 col-span-4 mt-24", ratio: "aspect-[5/4]" },
};

function count(id: Category) {
  return PRODUCTS.filter((p) => p.category === id).length;
}

function Entry({ index, id, blurb, image }: { index: number; id: Category; blurb: string; image: string }) {
  const l = LAYOUT[id];
  const img = (
    <div className={`relative overflow-hidden bg-[var(--champagne)] ${l.ratio}`}>
      <Image
        src={image}
        alt={`${CATEGORY_LABELS[id]} in 22K gold`}
        fill
        sizes="(min-width: 768px) 45vw, 80vw"
        className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
      />
    </div>
  );
  return (
    <Link href={`/#shop-${id}`} className="group block">
      {l.reveal ? <MaskReveal>{img}</MaskReveal> : img}
      <div className="mt-5 grid grid-cols-[auto_1fr] gap-x-5">
        <span className="pt-2 text-[11px] tabular-nums tracking-[0.12em] text-[var(--gold)]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <h3 className="t-h3 inline bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-700 ease-out group-hover:bg-[length:100%_1px]">
            {CATEGORY_LABELS[id]}
          </h3>
          <p className="mt-1.5 text-[13px] font-light text-[var(--muted)]">
            {blurb} <span className="text-[var(--muted-2)]">· {count(id)}</span>
          </p>
        </div>
      </div>
    </Link>
  );
}

export function Collection() {
  return (
    <section id="collection" className="scroll-mt-16 py-16 md:py-20">
      <div className="container-site gutter">
        <SectionHeader
          title={<><span className="md:whitespace-nowrap">Six forms of temple gold</span></>}
          description="Necklaces and haars for the wedding, jhumkas and rings for every day after it. All of it in 22 karat gold."
        />

        {/* Desktop: arranged spread */}
        <div className="mt-16 hidden grid-cols-12 gap-x-8 gap-y-16 md:grid">
          {CATEGORY_INDEX.map((c, i) => (
            <div key={c.id} className={LAYOUT[c.id].cls}>
              <Entry index={i} id={c.id} blurb={c.blurb} image={c.image} />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: swipe through tall frames */}
      <ul className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 md:hidden">
        {CATEGORY_INDEX.map((c, i) => (
          <li key={c.id} className="w-[78vw] shrink-0 snap-start">
            <Link href={`/#shop-${c.id}`} className="block">
              <div className="relative aspect-[4/5] overflow-hidden bg-[var(--champagne)]">
                <Image src={c.image} alt={`${CATEGORY_LABELS[c.id]} in 22K gold`} fill sizes="78vw" className="object-cover" />
              </div>
              <div className="mt-4 flex items-baseline gap-4">
                <span className="text-[11px] tabular-nums tracking-[0.12em] text-[var(--gold)]">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-h3">{CATEGORY_LABELS[c.id]}</span>
              </div>
              <p className="mt-1 pl-[34px] text-[13px] font-light text-[var(--muted)]">{c.blurb}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
