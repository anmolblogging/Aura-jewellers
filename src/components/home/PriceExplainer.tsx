import { enquireHref } from "@/lib/aura-data";
import { Reveal } from "./Reveal";

const LINES = [
  { label: "Today's 22K gold rate", detail: "per gram, on the day you ask" },
  { label: "× Net gold weight", detail: "gold only, stones and thread excluded" },
  { label: "+ Making charges", detail: "the karigar's hours at the bench" },
  { label: "+ Stones and beads", detail: "rubies, emeralds, pearls, if any" },
  { label: "+ Tax", detail: "as applicable" },
];

/** Explains how a price on request is built, as a receipt-style card. */
export function PriceExplainer() {
  return (
    <section id="price-guide" className="scroll-mt-20 bg-[var(--bg-deep)] px-5 py-20 text-[var(--on-deep)] md:px-10 md:py-28">
      <div className="mx-auto grid max-w-[1240px] items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <p className="eyebrow !text-[var(--gold-soft)]">Why we say “price on request”</p>
          <h2 className="mt-4 font-serif-display text-[36px] leading-[1.1] md:text-[50px]">
            An honest price, <span className="font-accent text-[var(--gold-soft)]">worked out on the day</span>
          </h2>
          <p className="mt-6 max-w-[480px] text-[16px] font-light leading-[1.85] text-[var(--on-deep)]/75">
            Gold is priced fresh every morning, so a number printed here would soon be
            wrong. Message us about any piece and we will send its price at today&apos;s
            rate, with each part of the sum shown, so you can compare clearly.
          </p>
          <a
            href={enquireHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-luxury mt-10 inline-flex items-center gap-2 bg-[var(--gold-soft)] px-7 py-3.5 text-[12px] uppercase tracking-[0.18em] text-[var(--bg-deep)] transition-colors hover:bg-[var(--on-deep)]"
          >
            Get today&apos;s price
          </a>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative bg-[var(--bg)] p-8 text-[var(--ink)] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] md:p-10">
            <div className="flex items-baseline justify-between border-b border-dashed border-[var(--border-strong)] pb-5">
              <p className="font-serif-display text-[22px]">Your price</p>
              <p className="font-accent text-[16px] text-[var(--muted-2)]">sent on WhatsApp</p>
            </div>
            <ol className="divide-y divide-dashed divide-[var(--border-strong)]">
              {LINES.map((l) => (
                <li key={l.label} className="flex items-baseline justify-between gap-6 py-4">
                  <span className="text-[15px]">{l.label}</span>
                  <span className="text-right text-[13px] font-light text-[var(--muted)]">{l.detail}</span>
                </li>
              ))}
            </ol>
            <div className="flex items-baseline justify-between border-t-2 border-[var(--ink)] pt-5">
              <span className="font-serif-display text-[20px]">Total</span>
              <span className="font-accent text-[22px] text-[var(--accent)]">today&apos;s figure</span>
            </div>
            <span className="absolute -right-3 -top-3 flex h-16 w-16 rotate-12 items-center justify-center rounded-full border-2 border-[var(--accent)] text-center text-[9px] uppercase leading-tight tracking-[0.14em] text-[var(--accent)]">
              22K<br />hall&shy;marked
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
