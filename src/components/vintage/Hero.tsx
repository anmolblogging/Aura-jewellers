import Image from "next/image";
import { CircleLink } from "../CircleLink";
import { enquireHref, productByName } from "@/lib/aura-data";
import { Lotus } from "../home/Ornament";

const PIECE = productByName("Victorian Silver Vase");

const NOTES = [
  { label: "Made", text: "Crafted years ago, before silver's recent rise, in solid 925 sterling." },
  { label: "Kept", text: "Never sold. Kept in velvet and cedar in our private vault since." },
  { label: "Released", text: "Up to 50% off, until 31 October. Once a piece is gone, it's gone.", link: "Ask us" },
];

/* Thin, high-contrast Fraunces at its largest optical size, as on a title page */
const TITLE = "block font-serif-display font-[300] leading-[0.8] tracking-[-0.035em] [font-variation-settings:'opsz'_144,'wght'_300,'SOFT'_0,'WONK'_0]";

export function Hero() {
  return (
    <section className="framer-paper relative overflow-hidden">
      <div className="container-site gutter">
        {/* Folio line */}
        <div className="t-label fade-in flex items-center justify-between gap-4 pt-[30px] text-[var(--muted)]" style={{ animationDelay: "0.2s" }}>
          <span className="text-[var(--terracotta)]">Silversmiths since 1869</span>
          <span className="hidden md:inline">The Vault Release</span>
          <span>Up to 50% off, until 31 October</span>
        </div>

        <div className="relative pb-10 pt-6 md:h-[clamp(520px,42vw,590px)] md:pb-0 md:pt-4">
          <Lotus className="fade-in absolute right-[4%] top-[8%] hidden h-7 w-11 text-[var(--gold)]/80 md:block" />

          <h1 className="relative z-20">
            <span className="line-mask">
              <span className={`line-up ${TITLE} text-[26vw] text-[var(--ink)] md:text-[clamp(120px,15vw,200px)]`} style={{ animationDelay: "0.3s" }}>
                Fraser
              </span>
            </span>
            <span className="line-mask mt-[-0.04em] md:absolute md:right-[2%] md:top-[clamp(250px,23vw,330px)] md:mt-0">
              <span className={`line-up ${TITLE} text-right text-[26vw] text-[var(--terracotta)] md:text-[clamp(110px,13.5vw,180px)]`} style={{ animationDelay: "0.5s" }}>
                &amp; Hawes
              </span>
            </span>
          </h1>

          <div className="fade-in relative z-10 mt-4 max-w-[330px] md:mt-3" style={{ animationDelay: "0.85s" }}>
            <p className="font-deva text-[28px] leading-none text-[var(--gold)] md:text-[32px]">फ्रेज़र एंड हॉज़</p>
            <p className="mt-6 font-serif-display text-[26px] leading-[1.15] text-[var(--ink)]">Silver made at yesterday&apos;s price. Yours today.</p>
            <p className="mt-3 text-[16px] leading-[1.6] text-[var(--muted)]">
              We made these pieces years ago, before silver&apos;s price rise. Now we&apos;re passing that on, with up
              to 50% off.
            </p>
            <CircleLink href="/#shop" className="mt-5 inline-flex items-center gap-2 font-serif-display text-[19px] text-[var(--terracotta)] hover:underline">
              Shop the collection <span aria-hidden="true" className="text-[15px]">+</span>
            </CircleLink>
          </div>

          {/* The arch, tucked against the end of "Fraser" */}
          <div className="relative mx-auto mt-10 w-[64vw] max-w-[300px] md:absolute md:left-[47%] md:top-[clamp(20px,2vw,32px)] md:mt-0 md:w-[clamp(220px,20vw,270px)]">
            <div aria-hidden="true" className="absolute -inset-[35%] rounded-full bg-[radial-gradient(closest-side,rgba(221,169,162,0.5),transparent)]" />
            <div
              data-hero-arch
              className="hero-unveil relative rounded-t-full bg-[linear-gradient(155deg,#f0d48f,#b88a36_40%,#7d5a1c_75%,#c9a24f)] p-[7px] shadow-[0_28px_50px_-28px_rgba(42,31,26,0.75)]"
              style={{ animationDelay: "0.4s" }}
            >
              <div className="rounded-t-full bg-[#f6ecd7] p-[3px]">
                <div className="arch relative aspect-[3/4.3]">
                  <Image src={PIECE.image} alt={`${PIECE.name}, solid 925 sterling silver`} fill preload sizes="(min-width: 768px) 20vw, 64vw" className="hero-settle object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Three small notes along the foot */}
        <div className="fade-in grid gap-grid border-t border-[var(--gold)]/50 py-8 md:grid-cols-3" style={{ animationDelay: "1.05s" }}>
          {NOTES.map((n) => (
            <div key={n.label}>
              <p className="t-label text-[var(--terracotta)]">{n.label}</p>
              <p className="mt-2 max-w-[30ch] text-[14px] leading-[1.6] text-[var(--muted)]">
                {n.text}{" "}
                {n.link && (
                  <a href={enquireHref()} target="_blank" rel="noopener noreferrer" className="font-serif-display text-[14px] text-[var(--terracotta)] hover:underline">
                    {n.link} →
                  </a>
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
