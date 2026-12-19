import Image from "next/image";
import Link from "next/link";
import { enquireHref, productByName } from "@/lib/aura-data";

const HERO = productByName("Majestic Multi-Layered Haar");

function Actions({ onPhoto }: { onPhoto: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
      <Link href="/#collection" className={onPhoto ? "btn-ghost" : "btn-solid"}>
        Explore collection
      </Link>
      <a
        href={enquireHref()}
        target="_blank"
        rel="noopener noreferrer"
        className={`link-line t-label ${onPhoto ? "text-[var(--ivory)]" : "text-[var(--ink)]"}`}
      >
        Enquire on WhatsApp
      </a>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative bg-[var(--espresso)]">
      {/* Photograph */}
      <div className="hero-unveil relative h-[74svh] overflow-hidden md:h-[100svh] md:min-h-[680px]">
        <Image
          src={HERO.image}
          alt={`${HERO.name} in 22K gold, on burgundy velvet`}
          fill
          preload
          quality={75}
          sizes="100vw"
          className="hero-settle object-cover object-[38%_60%] md:object-[50%_62%]"
        />
        {/* Shade only where the type sits */}
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(24,14,11,0.86)_0%,rgba(24,14,11,0.7)_35%,rgba(24,14,11,0.3)_58%,rgba(24,14,11,0)_75%)] md:block" />
        <div className="absolute inset-x-0 bottom-0 hidden h-2/3 bg-[linear-gradient(0deg,rgba(24,14,11,0.6)_0%,rgba(24,14,11,0)_100%)] md:block" />

        {/* Desktop type, over the photograph */}
        <div className="absolute inset-0 hidden md:block">
          <div className="container-site gutter flex h-full flex-col justify-end pb-16 lg:pb-20">
            <p className="fade-in t-label text-[var(--gold-soft)]" style={{ animationDelay: "1.1s" }}>
              22 Karat <span className="mx-3 opacity-50">|</span> Handcrafted <span className="mx-3 opacity-50">|</span> Hallmarked
            </p>
            <h1 className="t-display mt-6 max-w-[11ch] text-[var(--ivory)] [text-shadow:0_2px_24px_rgba(20,12,9,0.45)]">
              <span className="line-mask"><span className="line-up" style={{ animationDelay: "1.15s" }}>Antique gold,</span></span>
              <span className="line-mask"><span className="line-up" style={{ animationDelay: "1.3s" }}>made by hand</span></span>
            </h1>
            <div className="fade-in mt-10" style={{ animationDelay: "1.7s" }}>
              <Actions onPhoto />
            </div>
          </div>
        </div>

        {/* Caption, as in a printed campaign */}
        <p className="fade-in absolute bottom-6 right-5 hidden text-right text-[12px] font-light leading-relaxed text-[var(--ivory)]/75 md:right-12 md:block lg:right-[72px] lg:bottom-20" style={{ animationDelay: "2s" }}>
          {HERO.name}
          <br />
          <span className="text-[var(--ivory)]/50">22K gold</span>
        </p>
      </div>

      {/* Mobile type, below the photograph */}
      <div className="bg-[var(--ivory)] px-5 pb-14 pt-9 md:hidden">
        <p className="t-label text-[var(--gold)]">22 Karat · Handcrafted · Hallmarked</p>
        <h1 className="t-display mt-5">Antique gold, made by hand</h1>
        <p className="t-body mt-5 max-w-[34ch]">
          Temple necklaces, rani haars, jhumkas and bangles in 22 karat gold.
        </p>
        <div className="mt-8">
          <Actions onPhoto={false} />
        </div>
      </div>
    </section>
  );
}
