import Image from "next/image";
import { CircleLink } from "../CircleLink";
import { CATEGORY_LABELS, rupees, type Product } from "@/lib/aura-data";

/**
 * A piece in the showroom, laid out like a card from an old jeweller's
 * catalogue: photograph on a parchment mat, name and Vault Release price below. Opens the piece's page.
 */
export function ProductCard({ product, sizes }: { product: Product; sizes: string }) {
  return (
    <CircleLink href={product.href} returnTo="/#shop" data-cursor="view" className="group block">
      <div className="frame-gold transition-colors duration-700 group-hover:border-[var(--gold)]">
        <div className="relative aspect-[4/5] overflow-hidden bg-[var(--champagne)]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes={sizes}
            className="object-cover transition-[transform,filter] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] [filter:sepia(0.08)_saturate(0.95)] group-hover:scale-[1.05] group-hover:[filter:none]"
          />
        </div>
      </div>
      <p className="t-label mt-4 text-[9px] text-[var(--muted-2)]">{CATEGORY_LABELS[product.category]}</p>
      <h3 className="mt-1.5 font-serif-display text-[17px] leading-snug md:text-[19px]">{product.name}</h3>
      <span className="mt-1.5 inline-block font-serif-display text-[14px] text-[var(--terracotta)] group-hover:underline">{rupees(product.now)} · was {rupees(product.was)} →</span>
    </CircleLink>
  );
}
