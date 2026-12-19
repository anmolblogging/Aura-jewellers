import Image from "next/image";
import { enquireHref, productByName } from "@/lib/aura-data";
import { Reveal } from "./Reveal";
import { Mandala } from "./Ornaments";

const LEAD = productByName("Statement Bridal Gold Necklace");
const SET = ["Majestic Multi-Layered Haar", "Majestic Floral Jhumka", "Antique Tapestry Bangles"].map(productByName);

export function BridalEdit() {
  return (
    <section className="relative overflow-hidden section">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <Mandala className="animate-spin-slow absolute -left-16 -top-16 h-56 w-56 text-[var(--gold)]/40" />
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image src={LEAD.image} alt={`${LEAD.name} in 22K gold`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 right-6 max-w-[240px] bg-[var(--accent)] px-6 py-5 text-[var(--accent-ink)] shadow-xl md:right-10">
            <p className="font-serif-display text-[20px] leading-tight">{LEAD.name}</p>
            <p className="mt-1 text-[12px] font-light opacity-80">{LEAD.note}</p>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="eyebrow">The bridal edit</p>
            <h2 className="mt-4 h-section">
              Dressed for the <span className="accent-word">pheras</span>, kept for the next generation
            </h2>
            <p className="mt-6 lede">
              A bridal set is built around one statement necklace. We help you pair it with a
              haar to layer below, earrings that balance the neckline and bangles that match the
              finish, so every piece is chosen to be worn together.
            </p>
          </Reveal>

          <ul className="mt-10 space-y-3">
            {SET.map((p, i) => (
              <li key={p.name}>
                <Reveal delay={0.08 * i}>
                  <a
                    href={enquireHref(p.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-5 border border-[var(--border)] bg-[var(--bg-soft)] p-3 transition-colors hover:border-[var(--gold)]"
                  >
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden">
                      <Image src={p.image} alt={p.name} fill sizes="80px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    </div>
                    <div className="flex-1">
                      <p className="font-serif-display text-[18px]">{p.name}</p>
                      <p className="text-[13px] font-light text-[var(--muted)]">{p.note}</p>
                    </div>
                    <span className="pr-3 font-accent text-[13px] text-[var(--accent)]">Ask price</span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={0.3}>
            <a href={enquireHref("bridal set")} target="_blank" rel="noopener noreferrer" className="btn-solid btn-luxury mt-10">
              Plan a bridal set with us
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
