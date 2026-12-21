import Image from "next/image";
import { CircleLink } from "../CircleLink";
import { CATEGORY_INDEX, CATEGORY_LABELS } from "@/lib/aura-data";
import { TextRise } from "../home/Motion";

/** The six kinds of piece, each in its own arched window, like a gallery wall. */
export function ShopByForm() {
  return (
    <section id="collection" className="scroll-mt-20 section-y">
      <div className="container-site gutter">
        <TextRise className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="t-h2">Shop by category</h2>
          <CircleLink href="/#shop" className="font-serif-display text-[17px] italic text-[var(--terracotta)] hover:underline">
            View all pieces →
          </CircleLink>
        </TextRise>

        <ul className="mt-head grid grid-cols-2 gap-grid md:grid-cols-3 xl:grid-cols-6">
          {CATEGORY_INDEX.map((c) => (
            <li key={c.id}>
              <CircleLink href={`/#shop-${c.id}`} data-cursor="view" className="group block text-center">
                <div className="rounded-t-full bg-[var(--rose)]/80 p-[6px] shadow-[0_14px_30px_-22px_rgba(42,31,26,0.6)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5">
                  <div className="arch relative aspect-[3/4]">
                    <Image
                      src={c.image}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 15vw, (min-width: 768px) 30vw, 50vw"
                      className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                    />
                  </div>
                </div>
                <h3 className="mt-4 text-left font-serif-display text-[18px] leading-tight md:text-[19px]">{CATEGORY_LABELS[c.id]}</h3>
                <p className="t-label mt-1.5 text-left text-[8.5px] leading-[1.6] text-[var(--muted-2)]">{c.blurb}</p>
              </CircleLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
