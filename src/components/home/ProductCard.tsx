import Image from "next/image";
import { CATEGORY_LABELS, enquireHref, type Product } from "@/lib/aura-data";

export function ProductCard({ product, sizes }: { product: Product; sizes: string }) {
  return (
    <a
      href={enquireHref(product.name)}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
      aria-label={`${product.name}: enquire on WhatsApp`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[var(--champagne)]">
        <Image
          src={product.image}
          alt={`${product.name} in 22K gold`}
          fill
          sizes={sizes}
          className="object-cover transition-[transform,filter] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-hover:brightness-[0.92]"
        />
        <span className="absolute inset-x-0 bottom-0 hidden translate-y-full items-center justify-between bg-[var(--ivory)] px-4 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--ink)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 md:flex">
          Enquire on WhatsApp <span aria-hidden="true">→</span>
        </span>
      </div>
      <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--gold)]">
        {CATEGORY_LABELS[product.category]}
      </p>
      <h3 className="mt-1.5 font-serif-display text-[20px] leading-snug md:text-[22px]">{product.name}</h3>
      <p className="mt-1 text-[13px] font-light text-[var(--muted-2)]">
        Price on request<span className="md:hidden"> · Enquire</span>
      </p>
    </a>
  );
}
