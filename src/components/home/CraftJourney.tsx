import Image from "next/image";
import { productByName } from "@/lib/aura-data";
import { Reveal } from "./Reveal";

const STEPS = [
  {
    title: "Drawn",
    copy: "Every design begins as a drawing, sized to sit right on the collarbone or the wrist.",
    image: productByName("Antique Deity Haar").image,
  },
  {
    title: "Carved",
    copy: "Karigars chase and carve the gold by hand, panel by panel, over days rather than hours.",
    image: productByName("Square Antique Ring").image,
  },
  {
    title: "Finished",
    copy: "Stones are set, the antique patina is brought up, and each piece is weighed and hallmarked.",
    image: productByName("Shimmering Disc Bracelet").image,
  },
];

export function CraftJourney() {
  return (
    <section className="px-5 py-20 md:px-10 md:py-28">
      <Reveal className="mx-auto max-w-[760px] text-center">
        <p className="eyebrow">From the bench</p>
        <h2 className="mt-4 font-serif-display text-[36px] leading-[1.1] md:text-[50px]">
          Three pairs of hands, <span className="font-accent text-[var(--accent)]">one piece</span>
        </h2>
      </Reveal>

      <ol className="mx-auto mt-14 grid max-w-[1320px] gap-10 md:grid-cols-3 md:gap-8">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={i * 0.1} className={i === 1 ? "md:mt-16" : ""}>
              <div className="arch relative aspect-[3/4] overflow-hidden">
                <Image src={s.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                <span className="absolute left-1/2 top-6 -translate-x-1/2 font-accent text-[44px] leading-none text-[var(--on-deep)] drop-shadow">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-6 font-serif-display text-[26px]">{s.title}</h3>
              <div className="rule-dot mt-4 w-24" />
              <p className="mt-4 text-[15px] font-light leading-[1.8] text-[var(--muted)]">{s.copy}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
