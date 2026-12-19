import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { enquireHref, productByName } from "@/lib/aura-data";
import { Mandala } from "./Ornaments";

const MAIN = productByName("Royal Statement Masterpiece");
const SIDE_TOP = productByName("Royal Ruby Jhumka");
const SIDE_BOTTOM = productByName("Emerald Cocktail Ring");

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[var(--bg-deep)] text-[var(--on-deep)]">
      <Mandala className="animate-spin-slow pointer-events-none absolute -right-48 -top-40 h-[760px] w-[760px] text-[var(--gold)]/15" />

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 pb-16 pt-12 md:px-10 lg:min-h-[min(calc(100svh-72px),860px)] lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-16">
        <div className="relative z-10">
          <p
            style={{ animationDelay: "1.5s" }}
            className="hero-fade eyebrow !text-[var(--gold-soft)]"
          >
            22 karat · hallmarked · made by hand
          </p>

          <h1 className="mt-6 font-serif-display text-[46px] leading-[1.02] sm:text-[64px] xl:text-[84px]">
            {["Gold that", "carries the"].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <span className="hero-rise" style={{ animationDelay: `${1.55 + i * 0.12}s` }}>
                  {line}
                </span>
              </span>
            ))}
            <span className="block overflow-hidden pb-2">
              <span className="hero-rise font-accent text-[1.08em] text-[var(--gold-soft)]" style={{ animationDelay: "1.8s" }}>
                family forward.
              </span>
            </span>
          </h1>

          <p
            style={{ animationDelay: "2s" }}
            className="hero-fade mt-7 max-w-[460px] text-[16px] font-light leading-[1.8] text-[var(--on-deep)]/75"
          >
            Temple necklaces, rani haars, jhumkas and bangles, made by karigars who
            learned the work from their fathers. Ask us on WhatsApp and we will send
            today&apos;s price, worked out line by line.
          </p>

          <div
            style={{ animationDelay: "2.1s" }}
            className="hero-fade mt-10 flex flex-wrap items-center gap-4"
          >
            <Link href="/#shop" className="btn-luxury inline-flex items-center gap-2 bg-[var(--gold-soft)] px-7 py-3.5 text-[12px] uppercase tracking-[0.18em] text-[var(--bg-deep)] transition-colors hover:bg-[var(--on-deep)]">
              Browse the collection <ArrowDownRight className="h-4 w-4" />
            </Link>
            <a
              href={enquireHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center border-b border-[var(--gold-soft)]/50 pb-1 text-[12px] uppercase tracking-[0.18em] text-[var(--gold-soft)] transition-colors hover:border-[var(--gold-soft)]"
            >
              Ask for today&apos;s price
            </a>
          </div>
        </div>

        {/* Arch collage */}
        <div className="relative mx-auto grid w-full max-w-[640px] grid-cols-[1.45fr_1fr] gap-4 md:gap-5">
          <figure
            style={{ animationDelay: "1.6s" }}
            className="hero-fade arch-pointed relative row-span-2 aspect-[3/4.4] overflow-hidden"
          >
            <Image src={MAIN.image} alt={`${MAIN.name} in 22K gold`} fill preload sizes="(min-width: 1024px) 34vw, 58vw" className="object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-5 pt-16 text-[13px] tracking-[0.04em]">
              {MAIN.name}
            </figcaption>
          </figure>
          {[SIDE_TOP, SIDE_BOTTOM].map((p, i) => (
            <figure
              key={p.name}
              style={{ animationDelay: `${1.75 + i * 0.12}s` }}
              className={`hero-fade relative aspect-square overflow-hidden ${i === 0 ? "arch self-end" : "self-start"}`}
            >
              <Image src={p.image} alt={`${p.name} in 22K gold`} fill sizes="(min-width: 1024px) 22vw, 40vw" className="object-cover" />
            </figure>
          ))}
          <div className="pointer-events-none absolute -bottom-5 -left-5 hidden md:block h-24 w-24 border-b border-l border-[var(--gold)]/60" />
          <div className="pointer-events-none absolute -right-5 -top-5 hidden md:block h-24 w-24 border-r border-t border-[var(--gold)]/60" />
        </div>
      </div>
    </section>
  );
}
