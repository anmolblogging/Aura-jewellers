import Image from "next/image";
import { enquireHref, productByName } from "@/lib/aura-data";
import { MaskReveal, Parallax } from "./Motion";
import { SectionHeader } from "./SectionHeader";

const LEAD = productByName("Statement Bridal Gold Necklace");
const INSET = productByName("Majestic Floral Jhumka");
const SET = ["Regal Medallion Haar", "Dazzling Red Chaand Balis", "Antique Tapestry Bangles"].map(productByName);

export function BridalEdit() {
  return (
    <section id="bridal" className="scroll-mt-16 bg-[var(--burgundy)] text-[var(--on-deep)]">
      <div className="container-site gutter py-16 md:py-20">
        <SectionHeader
          tone="dark"
          kicker="For the wedding"
          deva="दुल्हन"
          title={<>The bridal edit</>}
          description="A bridal set starts with one statement necklace. We help you pair it with a haar to layer below, earrings that balance the neckline, and bangles in the same finish."
        />

        <div className="mt-12 grid gap-20 md:mt-16 md:grid-cols-12 md:gap-8">
          {/* Photographs */}
          <div className="relative md:col-span-6">
            <div className="frame-gold arch border-[var(--gold)] bg-[var(--burgundy)] p-2">
              <Parallax className="arch relative aspect-[4/5] md:aspect-[5/6]" distance={50}>
                <Image src={LEAD.image} alt={`${LEAD.name} in 22K gold`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </Parallax>
            </div>
            <MaskReveal
              delay={0.2}
              className="arch absolute -bottom-10 -right-4 w-[42%] border border-[var(--gold)] bg-[var(--burgundy)] p-1.5 md:-bottom-16 md:-right-24 md:w-[44%]"
            >
              <div className="arch relative aspect-[3/4]">
                <Image src={INSET.image} alt={`${INSET.name} in 22K gold`} fill sizes="(min-width: 768px) 22vw, 42vw" className="object-cover" />
              </div>
            </MaskReveal>
          </div>

          {/* The set */}
          <div className="md:col-span-4 md:col-start-9 md:sticky md:top-28 md:self-start">
            <p className="t-kicker text-[var(--gold-soft)]">Pieces to wear with it</p>
            <ul className="mt-5 border-t border-[var(--on-deep)]/20">
              {SET.map((p) => (
                <li key={p.name} className="border-b border-[var(--on-deep)]/20">
                  <a
                    href={enquireHref(p.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group -mx-3 flex items-center gap-5 px-3 py-4 transition-colors duration-500 hover:bg-[var(--on-deep)]/[0.06] focus-visible:bg-[var(--on-deep)]/[0.06] focus-visible:outline-none"
                  >
                    <span className="arch relative h-16 w-14 shrink-0">
                      <Image src={p.image} alt="" fill sizes="56px" className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-serif-display text-[19px] leading-snug transition-colors duration-500 group-hover:text-[var(--gold-soft)]">{p.name}</span>
                      <span className="mt-1 block text-[11px] uppercase tracking-[0.18em] text-[var(--on-deep)]/55">Ask on WhatsApp</span>
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--on-deep)]/25 text-[var(--gold-soft)] transition-colors duration-500 group-hover:border-[var(--gold-soft)] group-hover:bg-[var(--gold-soft)] group-hover:text-[var(--burgundy)]" aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>

            <a href={enquireHref("bridal set consultation")} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-10 w-full">
              Book a bridal consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
