import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/piece/Gallery";
import { ProductCard } from "@/components/home/ProductCard";
import { CircleLink, CloseLink } from "@/components/CircleLink";
import { Divider, Kicker } from "@/components/home/Ornament";
import {
  CATEGORY_LABELS,
  CATEGORY_NOTES,
  PIECES,
  PRODUCTS,
  collectionHref,
  enquireHref,
  pieceBySlug,
} from "@/lib/aura-data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PIECES.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const piece = pieceBySlug((await params).slug);
  if (!piece) return {};
  return {
    title: `${piece.name} | Ambar House`,
    description: `${piece.name}: ${piece.note.toLowerCase()}. Natural diamonds, set by hand in 18K gold. Ask for the price on WhatsApp.`,
    openGraph: { images: [piece.images[0].src] },
  };
}

/** One line of the ledger, with a dotted leader between label and value */
function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-3 py-2.5">
      <dt className="t-label shrink-0 text-[10px] text-[var(--muted-2)]">{label}</dt>
      <span aria-hidden="true" className="min-w-6 flex-1 translate-y-[-3px] border-b border-dotted border-[var(--gold)]/60" />
      <dd className="text-right font-serif-display text-[16px]">{children}</dd>
    </div>
  );
}

/** A line of the worked bill */
function BillLine({ n, label, value }: { n: string; label: string; value: string }) {
  return (
    <li className="grid grid-cols-[28px_1fr_auto] items-baseline gap-3 border-b border-[var(--gold)]/30 py-3.5">
      <span className="font-serif-display text-[14px] text-[var(--gold)]">{n}</span>
      <span className="text-[15px] text-[var(--ink)]">{label}</span>
      <span className="font-serif-display text-[15px] text-[var(--muted)]">{value}</span>
    </li>
  );
}

export default async function PiecePage({ params }: Props) {
  const piece = pieceBySlug((await params).slug);
  if (!piece) notFound();

  const notes = CATEGORY_NOTES[piece.category];
  const category = CATEGORY_LABELS[piece.category];
  const ask = enquireHref(piece.name);

  // Other pieces from the same category, one card per piece (not per photograph)
  const seen = new Set<string>([`/pieces/${piece.slug}`]);
  const related = PRODUCTS.filter((p) => {
    const page = p.href.split("#")[0];
    if (p.category !== piece.category || seen.has(page)) return false;
    seen.add(page);
    return true;
  }).slice(0, 4);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="framer-paper pb-[var(--section)]">
        <div className="container-site gutter pt-8 md:pt-10">
          {/* Breadcrumb */}
          <div className="flex items-start justify-between gap-6">
          <nav aria-label="Breadcrumb" className="t-label text-[10px] text-[var(--muted-2)]">
            <ol className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <li>
                <CircleLink href="/" className="hover:text-[var(--ink)]">Home</CircleLink>
              </li>
              <li aria-hidden="true" className="text-[var(--gold)]">·</li>
              <li>
                <CircleLink href={collectionHref(piece.category)} className="hover:text-[var(--ink)]">{category}</CircleLink>
              </li>
              <li aria-hidden="true" className="text-[var(--gold)]">·</li>
              <li aria-current="page" className="text-[var(--ink)]">{piece.name}</li>
            </ol>
          </nav>
            <CloseLink className="group shrink-0 font-serif-display text-[16px] text-[var(--terracotta)]">
              <span className="inline-block transition-transform duration-500 group-hover:-translate-x-1.5">←</span>{" "}
              <span className="group-hover:underline">Back</span>
            </CloseLink>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-[var(--block-gap)] lg:grid-cols-[1.1fr_1fr] [&>*]:min-w-0">
            <Gallery name={piece.name} images={piece.images} />

            {/* The description, kept in view while the photographs scroll */}
            <div className="lg:sticky lg:top-[110px] lg:self-start">
              <Kicker deva="हीरा">{piece.isSet ? "Necklace set" : category} · Diamonds</Kicker>
              <h1 className="ital-display mt-4 text-[44px] leading-[1] md:text-[60px]">
                <span className="line-mask">
                  <span className="line-up" style={{ animationDelay: "0.45s" }}>{piece.name}</span>
                </span>
              </h1>
              <p className="mt-3 font-serif-display text-[19px] text-[var(--muted)]">{piece.note}</p>

              <Divider className="my-7" />

              <p className="max-w-[52ch] text-[16px] leading-[1.65] text-[var(--muted)]">
                {piece.isSet
                  ? "A necklace with the earrings made to go with it, photographed on the bust and laid flat so you can see every stone. The pieces can be ordered together or on their own."
                  : notes.story}
              </p>

              <dl className="mt-7 border-y border-[var(--gold)]/50">
                <Row label="Diamonds">Natural, certified, details on request</Row>
                <Row label="Metal">18 karat gold, yellow, white or rose</Row>
                {piece.code && <Row label="Reference">{piece.code}</Row>}
                <Row label="Fit">{notes.fit}</Row>
                <Row label="Delivery">Insured, UAE and worldwide</Row>
              </dl>

              {/* Price */}
              <div className="panel mt-8 p-6 md:p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="ital-display text-[30px] leading-none text-[var(--burgundy)]">Price on request</p>
                  <p className="t-label text-[9px] text-[var(--muted-2)]">Certificate included</p>
                </div>
                <p className="mt-3 text-[14px] leading-[1.6] text-[var(--muted)]">
                  Every diamond is priced on its own, so we send the price on WhatsApp the day you ask, with the four C&rsquo;s of every stone and each line of the sum.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a href={ask} target="_blank" rel="noopener noreferrer" className="btn-solid flex-1">
                    Ask for the price
                  </a>
                  <CircleLink href="/contact" className="btn-outline flex-1">
                    See it at the salon
                  </CircleLink>
                </div>
              </div>

              <p className="mt-6 text-[14px] text-[var(--muted)]">
                <span className="t-label mr-3 text-[10px] text-[var(--muted-2)]">Wear with</span>
                {notes.wear}
              </p>
            </div>
          </div>
        </div>
        </div>

        {/* How the price is reached, set out as a bill */}
        <section className="bg-[var(--bg-soft)] section-y">
          <div className="container-site gutter grid grid-cols-1 gap-[var(--block-gap)] md:grid-cols-[1fr_1.1fr] [&>*]:min-w-0">
            <div>
              <Kicker>Priced by the stone</Kicker>
              <h2 className="t-h2 mt-4">How we work out your price</h2>
              <p className="mt-5 max-w-[44ch] text-[16px] leading-[1.65] text-[var(--muted)]">
                No two diamonds are alike. When you ask, we list every stone in the piece with its grade and certificate, and write the bill out for you, line by line, before you decide anything.
              </p>
              <CircleLink href="/#price-guide" className="mt-6 inline-block font-serif-display text-[17px] text-[var(--terracotta)] hover:underline">
                Read the price guide →
              </CircleLink>
            </div>

            <div
              className="panel p-6 md:p-9"
              // On the beige section, the bill sits on cream paper so it still stands out
              style={{ background: "var(--ivory)", boxShadow: "inset 0 0 0 5px var(--ivory), inset 0 0 0 6px rgba(169, 126, 47, 0.35)" }}
            >
              <div className="flex items-baseline justify-between border-b border-[var(--gold)]/60 pb-3">
                <p className="font-serif-display text-[20px]">Ambar House</p>
                <p className="t-label text-[9px] text-[var(--muted-2)]">Estimate · {piece.name}</p>
              </div>
              <ol>
                <BillLine n="i." label="Centre diamond" value="by its four C's" />
                <BillLine n="ii." label="Accent diamonds" value="total carat weight" />
                <BillLine n="iii." label="Coloured gemstones" value="if any" />
                <BillLine n="iv." label="Hand-set 18K mount" value="claws & pavé" />
                <BillLine n="v." label="Diamond certificate" value="included" />
                <BillLine n="vi." label="VAT" value="as applicable" />
              </ol>
              <div className="mt-5 flex items-baseline justify-between">
                <p className="t-label text-[10px]">Your price</p>
                <a href={ask} target="_blank" rel="noopener noreferrer" className="ital-display text-[26px] text-[var(--terracotta)] hover:underline">
                  Ask on WhatsApp →
                </a>
              </div>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="section-y">
            <div className="container-site gutter">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <h2 className="t-h2">More {category.toLowerCase()}</h2>
                <CircleLink href={collectionHref(piece.category)} className="font-serif-display text-[17px] text-[var(--terracotta)] hover:underline">
                  See them all →
                </CircleLink>
              </div>
              <ul className="mt-head grid grid-cols-2 gap-grid md:grid-cols-4">
                {related.map((p) => (
                  <li key={p.name}>
                    <ProductCard product={p} sizes="(min-width: 768px) 22vw, 50vw" />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
