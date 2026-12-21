import Image from "next/image";
import { productByName } from "@/lib/aura-data";
import { MaskReveal, TextRise } from "./Motion";
import { SectionHeader } from "./SectionHeader";

/*
 * Close crops of finished pieces stand in for workshop photography. Swap in
 * real photographs of the karigars at the bench when the client has them.
 */
const STAGES = [
  {
    no: "०१",
    title: "Drawn",
    copy: "Each design starts on paper, drawn to size so it sits right on the collarbone or the wrist.",
    image: productByName("Bridal Filigree Necklace").image,
    crop: "object-[55%_72%] scale-[1.7]",
  },
  {
    no: "०२",
    title: "Carved",
    copy: "Karigars chase and carve the gold by hand, panel by panel, over days rather than hours.",
    image: productByName("Antique Deity Haar").image,
    crop: "object-[48%_58%] scale-[1.9]",
  },
  {
    no: "०३",
    title: "Finished",
    copy: "Stones are set, the antique finish is brought up, and each piece is weighed and hallmarked.",
    image: productByName("Teardrop Ruby Ring").image,
    crop: "object-[50%_55%] scale-[1.5]",
  },
];

function Photo({ image, crop, ratio, sizes }: { image: string; crop: string; ratio: string; sizes: string }) {
  return (
    <div className="frame-gold border-[var(--gold)]/60 bg-[var(--slate)] p-1.5">
      <div className={`relative overflow-hidden ${ratio}`}>
        <Image src={image} alt="" fill sizes={sizes} className={`object-cover ${crop}`} />
      </div>
    </div>
  );
}

function StageText({ no, title, copy }: { no: string; title: string; copy: string }) {
  return (
    <TextRise>
      <p className="flex items-center gap-3 font-deva text-[30px] leading-none text-[var(--gold-soft)]">
        {no} <span className="inline-block h-px w-10 bg-[var(--gold-soft)]/50" />
      </p>
      <h3 className="t-h2 mt-5 text-[var(--ivory)]">{title}</h3>
      <p className="mt-5 max-w-[34ch] text-[15px] font-light leading-[1.85] text-[var(--ivory)]/70">{copy}</p>
    </TextRise>
  );
}

export function Craft() {
  const [a, b, c] = STAGES;
  return (
    <section id="craft" className="scroll-mt-16 bg-[var(--slate)] text-[var(--ivory)]">
      <div className="container-site gutter py-16 md:py-20">
        <SectionHeader
          tone="dark"
          kicker="At the bench"
          deva="कारीगरी"
          title={<>From the drawing<br />to the finished piece</>}
          description="Every piece passes through the same three stages at the bench before it reaches you."
        />

        {/* 01: wide image left, text right */}
        <div className="mt-12 grid items-end gap-8 md:mt-16 md:grid-cols-12">
          <MaskReveal className="md:col-span-7">
            <Photo image={a.image} crop={a.crop} ratio="aspect-[4/3] md:aspect-[16/11]" sizes="(min-width: 768px) 58vw, 100vw" />
          </MaskReveal>
          <div className="md:col-span-4 md:col-start-9 md:pb-6">
            <StageText {...a} />
          </div>
        </div>

        {/* 02: text left, tall image right, set lower */}
        <div className="mt-20 grid items-start gap-8 md:mt-28 md:grid-cols-12">
          <div className="order-2 md:order-1 md:col-span-4 md:col-start-2 md:pt-40">
            <StageText {...b} />
          </div>
          <MaskReveal className="order-1 md:order-2 md:col-span-5 md:col-start-7">
            <Photo image={b.image} crop={b.crop} ratio="aspect-[4/5] md:aspect-[3/4]" sizes="(min-width: 768px) 42vw, 100vw" />
          </MaskReveal>
        </div>

        {/* 03: small square image, offset, with text under it */}
        <div className="mt-20 grid gap-8 md:mt-28 md:grid-cols-12">
          <div className="md:col-span-4 md:col-start-4">
            <MaskReveal>
              <Photo image={c.image} crop={c.crop} ratio="aspect-square" sizes="(min-width: 768px) 32vw, 100vw" />
            </MaskReveal>
            <div className="mt-10">
              <StageText {...c} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
