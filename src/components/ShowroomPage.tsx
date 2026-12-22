import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/home/ProductCard";
import { CircleLink, CloseLink } from "@/components/CircleLink";
import { Kicker } from "@/components/home/Ornament";
import {
  CATEGORY_BLURBS,
  CATEGORY_INDEX,
  CATEGORY_LABELS,
  PRODUCTS,
  collectionHref,
  type Category,
} from "@/lib/aura-data";

export type ShowroomSlug = Category | "all";

export const SHOWROOM_SLUGS: ShowroomSlug[] = ["all", ...CATEGORY_INDEX.map((c) => c.id)];

export const SHOWROOM_TITLE: Record<ShowroomSlug, string> = { all: "All pieces", ...CATEGORY_LABELS };
export const SHOWROOM_BLURB: Record<ShowroomSlug, string> = {
  all: "Every piece in the showroom: diamond necklaces and sets, earrings and rings, each available to order. Open one to see it closer and ask for the price.",
  ...CATEGORY_BLURBS,
};

/**
 * The showroom: every piece (/showroom) or one category (/showroom/rings),
 * as one grid, with tabs to move between them.
 */
export function ShowroomPage({ slug }: { slug: ShowroomSlug }) {
  const items = slug === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === slug);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="framer-paper pb-[var(--section)]">
          <div className="container-site gutter pt-8 md:pt-10">
            {/* Breadcrumb */}
            <div className="flex items-start justify-between gap-6">
              <nav aria-label="Breadcrumb" className="t-label text-[10px] text-[var(--muted-2)]">
                <ol className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <li>
                    <CircleLink href="/" className="hover:text-[var(--ink)]">Home</CircleLink>
                  </li>
                  <li aria-hidden="true" className="text-[var(--gold)]">·</li>
                  {slug === "all" ? (
                    <li aria-current="page" className="text-[var(--ink)]">Showroom</li>
                  ) : (
                    <>
                      <li>
                        <CircleLink href={collectionHref("all")} className="hover:text-[var(--ink)]">Showroom</CircleLink>
                      </li>
                      <li aria-hidden="true" className="text-[var(--gold)]">·</li>
                      <li aria-current="page" className="text-[var(--ink)]">{SHOWROOM_TITLE[slug]}</li>
                    </>
                  )}
                </ol>
              </nav>
              <CloseLink className="group shrink-0 font-serif-display text-[16px] text-[var(--terracotta)]">
                <span className="inline-block transition-transform duration-500 group-hover:-translate-x-1.5">←</span>{" "}
                <span className="group-hover:underline">Back</span>
              </CloseLink>
            </div>

            {/* Heading */}
            <div className="mt-10 grid gap-5 md:grid-cols-12 md:items-end md:gap-x-[var(--grid-x)]">
              <div className="md:col-span-7">
                <Kicker>{slug === "all" ? "Ambar House" : "The showroom"}</Kicker>
                <h1 className="t-h2 mt-4">{slug === "all" ? "The showroom" : SHOWROOM_TITLE[slug]}</h1>
              </div>
              <p className="text-[16px] leading-[1.6] text-[var(--muted)] md:col-span-4 md:col-start-9 md:pb-2">
                {SHOWROOM_BLURB[slug]}
              </p>
            </div>

            {/* The other collections, one click away */}
            <div className="mt-head flex items-end justify-between gap-6 border-b border-[var(--gold)]/50">
              <nav aria-label="Collections" className="no-scrollbar -mb-px flex min-w-0 flex-1 gap-8 overflow-x-auto">
                {SHOWROOM_SLUGS.map((s) => {
                  const current = s === slug;
                  return (
                    <CircleLink
                      key={s}
                      href={collectionHref(s)}
                      aria-current={current ? "page" : undefined}
                      className={`shrink-0 whitespace-nowrap border-b pb-3 font-serif-display text-[18px] transition-colors duration-300 md:text-[20px] ${
                        current
                          ? "border-[var(--terracotta)] text-[var(--terracotta)]"
                          : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {SHOWROOM_TITLE[s]}
                    </CircleLink>
                  );
                })}
              </nav>
              <p className="t-label shrink-0 pb-3.5 text-[10px] text-[var(--muted-2)]">
                {items.length} {items.length === 1 ? "piece" : "pieces"}
              </p>
            </div>

            <ul className="mt-head grid grid-cols-2 gap-grid md:grid-cols-3 xl:grid-cols-4">
              {items.map((p) => (
                <li key={p.name}>
                  <ProductCard product={p} sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
