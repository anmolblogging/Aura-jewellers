import Image from "next/image";
import { SALON_INFO, enquireHref, productByName } from "@/lib/aura-data";

const PHOTO = productByName("Antique Tapestry Bangles").image;

export function Closing() {
  return (
    <section id="visit" className="scroll-mt-16 bg-[var(--champagne)]">
      <div className="grid md:grid-cols-2">
        {/* Photograph runs to the edge of the screen */}
        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[640px]">
          <Image src={PHOTO} alt="Antique Tapestry Bangles in 22K gold" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>

        <div className="gutter flex flex-col justify-center py-16 md:py-20 md:pl-16 lg:pl-24">
          <div className="max-w-[520px]">
            <h2 className="t-h2">See the pieces<br />in your hands</h2>
            <p className="mt-6 text-[15px] font-light leading-[1.8] text-[var(--ink)]/75">
              Come in to try pieces on and have them weighed in front of you, or ask for a
              video call and we will show you any piece on camera.
            </p>

            <dl className="mt-10 text-[14px]">
              {[
                {
                  label: "Address",
                  value: (
                    <a href={SALON_INFO.mapsHref} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--burgundy)]">
                      {SALON_INFO.address}
                    </a>
                  ),
                },
                { label: "Hours", value: SALON_INFO.hours },
                {
                  label: "Contact",
                  value: (
                    <>
                      <a href={SALON_INFO.phoneHref} className="hover:text-[var(--burgundy)]">{SALON_INFO.phone}</a>
                      <span className="mx-2 text-[var(--ink)]/30">/</span>
                      <a href={SALON_INFO.emailHref} className="hover:text-[var(--burgundy)]">{SALON_INFO.email}</a>
                    </>
                  ),
                },
              ].map((row) => (
                <div key={row.label} className="grid grid-cols-[96px_1fr] gap-4 border-t border-[var(--ink)]/15 py-4 last:border-b">
                  <dt className="t-label pt-0.5 text-[var(--ink)]/55">{row.label}</dt>
                  <dd className="leading-relaxed">{row.value}</dd>
                </div>
              ))}
            </dl>

            <a
              href={enquireHref("a consultation")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-solid mt-10 w-full"
            >
              Start a consultation on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
