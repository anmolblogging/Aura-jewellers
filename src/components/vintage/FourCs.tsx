import Image from "next/image";
import { SectionHeader } from "../home/SectionHeader";

const CS = [
  {
    title: "Hallmark",
    line: "British assay stamp",
    copy: "Independently struck assay hallmarks visible under magnification, documenting date, foundry mark, and town standard.",
    piece: { image: "/silver/silver_hallmark.jpg", name: "A Fraser & Hawes hallmark close-up" },
  },
  {
    title: "Sterling",
    line: "92.5% pure silver",
    copy: "Guaranteed solid sterling bullion throughout. Absolutely no electroplating, hollow flashing, or base-metal core.",
    piece: { image: "/silver/cat_accessories.jpg", name: "Solid 925 sterling silver" },
  },
  {
    title: "Finishing",
    line: "Master artisan chasing",
    copy: "Individually repoussé-hammered and hand-burnished by silversmiths with decades of lineage at traditional benches.",
    piece: { image: "/silver/heritage_workshop.jpg", name: "Hand-finishing at the bench" },
  },
  {
    title: "Certificate",
    line: "Archival registrar folio",
    copy: "Each piece is accompanied by an embossed document of authenticity signed by our head registrar detailing catalogued provenance.",
    piece: { image: "/silver/cat_decor.jpg", name: "The certificate of authenticity" },
  },
];

/** Craft and authenticity, each under a double gold rule with one photograph in a gold frame. */
export function FourCs() {
  return (
    <section id="four-cs" className="scroll-mt-20 bg-[var(--bg-soft)] section-y">
      <div className="container-site gutter">
        <SectionHeader
          kicker="Craft and Authenticity"
          deva="चाँदी"
          title="A big discount, never lower craftsmanship"
          description="Every piece in the Vault Release adheres to our highest standards of master silversmithing. A big discount reflects historical silver valuation, never lower craftsmanship."
        />

        <ul className="mt-head grid grid-cols-2 gap-grid lg:grid-cols-4">
          {CS.map((c) => (
            <li key={c.title} className="border-t-[3px] border-double border-[var(--gold)] pt-6">
              <div className="frame-gold bg-[var(--ivory)]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image src={c.piece.image} alt={c.piece.name} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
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
