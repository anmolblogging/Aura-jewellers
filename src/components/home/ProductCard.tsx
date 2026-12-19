import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_LABELS, enquireHref, type Product } from "@/lib/aura-data";

/** Portrait product tile; the whole card opens WhatsApp for today's price. */
export function ProductCard({ product, sizes }: { product: Product; sizes: string }) {
  return (
    <a
      href={enquireHref(product.name)}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
      aria-label={`${product.name}: ask for today's price on WhatsApp`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[var(--bg-warm)]">
        <Image
          src={product.image}
          alt={`${product.name} in 22K gold`}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        <span className="absolute left-3 top-3 bg-[var(--bg)]/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[var(--muted)] backdrop-blur-sm">
          {CATEGORY_LABELS[product.category]}
        </span>
        <span className="absolute bottom-3 right-3 flex h-10 w-10 scale-75 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-serif-display text-[17px] leading-snug md:text-[18px]">{product.name}</h3>
          <p className="mt-1 text-[13px] font-light text-[var(--muted)]">{product.note}</p>
        </div>
        <span className="shrink-0 pt-1 font-accent text-[15px] text-[var(--accent)]">Ask price</span>
      </div>
    </a>
  );
}
