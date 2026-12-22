import Image from "next/image";
import { TextRise } from "../home/Motion";
import { Sprig } from "./Ornaments";

/** Who the pieces are for: the words on cream at the left, the portrait fading in from the right. */
export function AmbarWoman() {
  return (
    <section className="relative overflow-hidden bg-[var(--bg-soft)]">
      <div className="absolute inset-y-0 right-0 hidden w-[56%] md:block">
        <Image src="/diamonds/woman.jpg" alt="A woman wearing a ruby and diamond necklace and drop earrings" fill sizes="56vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-soft)] via-[var(--bg-soft)]/30 via-20% to-transparent to-45%" />
      </div>
      <Sprig className="pointer-events-none absolute -left-2 bottom-2 hidden h-[170px] w-[90px] text-[var(--gold)]/60 lg:block" />

      <div className="container-wide gutter relative">
        <TextRise className="max-w-[460px] py-16 md:py-24">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--gold)]">The Ambar Woman</p>
          <h2 className="mt-4 font-serif-display text-[clamp(34px,3.6vw,50px)] font-medium leading-[1.08] text-[var(--ink)]">
            For Women Who Define Their Own Brilliance
          </h2>
          <p className="mt-5 max-w-[40ch] text-[16px] leading-[1.6] text-[var(--ink)]/85">
            She chooses jewellery that feels personal. Sometimes delicate. Sometimes expressive. Always her own.
          </p>
          <span aria-hidden="true" className="mt-7 block h-px w-16 bg-[var(--gold)]" />
        </TextRise>
      </div>

      <div className="relative aspect-[524/218] md:hidden">
        <Image src="/diamonds/woman.jpg" alt="" fill sizes="100vw" className="object-cover" />
      </div>
    </section>
  );
}
