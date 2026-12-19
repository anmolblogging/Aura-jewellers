import Image from "next/image";
import { MessageCircle, Phone } from "lucide-react";
import { SALON_INFO, enquireHref, productByName } from "@/lib/aura-data";
import { Reveal } from "./Reveal";

const BG = productByName("Divine Temple Haar").image;

export function ConsultBand() {
  return (
    <section className="relative overflow-hidden">
      <Image src={BG} alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[var(--bg-deep)]/85" />
      <Reveal className="relative mx-auto max-w-[820px] px-5 py-24 text-center text-[var(--on-deep)] md:py-32">
        <p className="eyebrow !text-[var(--gold-soft)]">Talk to us</p>
        <h2 className="mt-5 font-serif-display text-[38px] leading-[1.1] md:text-[58px]">
          See it on a video call <span className="font-accent text-[var(--gold-soft)]">before you decide</span>
        </h2>
        <p className="mx-auto mt-6 max-w-[540px] text-[16px] font-light leading-[1.8] text-[var(--on-deep)]/75">
          We will turn any piece in the light for you, weigh it on camera and answer every
          question, with no pressure to buy.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href={enquireHref("a video call")} target="_blank" rel="noopener noreferrer" className="btn-luxury inline-flex items-center gap-2 bg-[var(--gold-soft)] px-7 py-3.5 text-[12px] uppercase tracking-[0.18em] text-[var(--bg-deep)] hover:bg-[var(--on-deep)]">
            <MessageCircle className="h-4 w-4" /> Book on WhatsApp
          </a>
          <a href={SALON_INFO.phoneHref} className="inline-flex items-center gap-2 border border-[var(--gold-soft)]/50 px-7 py-3.5 text-[12px] uppercase tracking-[0.18em] text-[var(--gold-soft)] hover:border-[var(--gold-soft)]">
            <Phone className="h-4 w-4" /> {SALON_INFO.phone}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
