import Image from "next/image";
import { SALON_INFO, enquireHref, productByName } from "@/lib/aura-data";
import { Kicker } from "./Ornament";

const PHOTO = productByName("Antique Tapestry Bangles").image;

export function Closing() {
  return (
    <section id="visit" className="relative scroll-mt-16 overflow-hidden bg-[var(--terracotta)] text-[var(--ivory)]">
      {/* The house name in Devanagari, large and faint, like a painted shop board */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[0.32em] left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-deva text-[46vw] leading-none text-[var(--rose)] opacity-30 md:text-[30vw]"
      >
        अंबर
      </p>

      <div className="container-site gutter relative grid items-center gap-14 py-20 md:grid-cols-12 md:gap-8 md:py-28">
        <div className="md:col-span-5">
          <div className="frame-gold arch mx-auto max-w-[420px] border-[var(--gold-soft)] bg-[var(--terracotta)] p-2">
            <div className="arch relative aspect-[4/5]">
              <Image src={PHOTO} alt="Antique Tapestry Bangles in 22K gold" fill sizes="(min-width: 768px) 34vw, 90vw" className="object-cover" />
            </div>
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <Kicker deva="पधारो" tone="dark">Visit the house</Kicker>
          <h2 className="t-h2 mt-5 text-[var(--ivory)]">
            See the pieces in your hands, over a cup of chai.
          </h2>
          <p className="mt-6 max-w-[46ch] text-[15px] leading-[1.75] text-[var(--ivory)]/80">
            Come in to try pieces on and have them weighed in front of you, or ask for a
            video call and we will show you any piece on camera.
          </p>

          <dl className="mt-10 text-[14px]">
            {[
              {
                label: "Address",
                value: (
                  <a href={SALON_INFO.mapsHref} target="_blank" rel="noopener noreferrer" className="underline decoration-[var(--gold-soft)]/50 underline-offset-4 hover:decoration-[var(--ivory)]">
                    {SALON_INFO.address}
                  </a>
                ),
              },
              { label: "Hours", value: SALON_INFO.hours },
              {
                label: "Contact",
                value: (
                  <>
                    <a href={SALON_INFO.phoneHref} className="hover:text-[var(--gold-soft)]">{SALON_INFO.phone}</a>
                    <span className="mx-2 text-[var(--ivory)]/40">/</span>
                    <a href={SALON_INFO.emailHref} className="hover:text-[var(--gold-soft)]">{SALON_INFO.email}</a>
                  </>
                ),
              },
            ].map((row) => (
              <div key={row.label} className="grid grid-cols-[96px_1fr] gap-4 border-t border-[var(--ivory)]/25 py-4 last:border-b">
                <dt className="t-label pt-0.5 text-[var(--gold-soft)]">{row.label}</dt>
                <dd className="leading-relaxed">{row.value}</dd>
              </div>
            ))}
          </dl>

          <a href={enquireHref("a consultation")} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-10 w-full sm:w-auto">
            Start a consultation on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
