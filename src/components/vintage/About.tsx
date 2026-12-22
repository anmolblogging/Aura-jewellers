import Image from "next/image";
import { CircleLink } from "../CircleLink";
import { productByName } from "@/lib/aura-data";
import { TextRise } from "../home/Motion";

const PHOTO = productByName("Oval Halo Ring");

const PROMISES = [
  { n: "१", title: "Made by hand", copy: "Every diamond set by hand by our setters, in 18 karat gold, and checked under the loupe before it leaves." },
  { n: "२", title: "Priced in the open", copy: "Carat, colour, clarity, the gold and the making charge, written out for you on WhatsApp." },
  { n: "३", title: "Looked after", copy: "Bring any piece back to the salon for cleaning and a check of every setting, whenever you like." },
];

/** A gold chain of loops strung with small beads, drawn as one line */
function Chain() {
  const loops = 8;
  const w = 75;
  return (
    <svg viewBox={`0 0 ${loops * w} 34`} fill="none" preserveAspectRatio="xMinYMid meet" className="h-[30px] w-full max-w-[600px]" aria-hidden="true">
      {Array.from({ length: loops }, (_, i) => {
        const x = i * w;
        return (
          <g key={i}>
            <path d={`M${x} 17c18-13 57-13 ${w} 0`} stroke="var(--gold)" strokeWidth="1.1" />
            <path d={`M${x} 17c18 13 57 13 ${w} 0`} stroke="var(--gold)" strokeWidth="1.1" opacity=".55" />
            <circle cx={x + w / 2} cy="7.5" r="2.4" stroke="var(--gold)" strokeWidth="1" />
            {i % 2 === 1 && <circle cx={x} cy="17" r="3.2" stroke="var(--terracotta)" strokeWidth="1.1" />}
          </g>
        );
      })}
    </svg>
  );
}

/** Who the house is: a plain heading, a short letter, one photograph in an arch. */
export function About() {
  return (
    <section id="about" className="framer-paper scroll-mt-20 section-y">
      <div className="container-site gutter">
        <div className="grid items-center gap-[var(--block-gap)] md:grid-cols-[1.1fr_0.9fr]">
          <TextRise>
            <p className="t-kicker">Craftsmanship</p>
            <h2 className="t-h2 mt-4">Crafted with intention.</h2>

            <div className="t-body mt-6 max-w-[600px] space-y-5">
              <p>
                Every piece begins with an appreciation for detail. From the placement of every stone to the balance of colour, proportion and form, each element is carefully considered.
              </p>
              <p>
                Each one is set by hand by our jewellers. Most designs can be changed for you, a larger centre stone, white gold instead of yellow, or a coloured stone among the diamonds, and we tell you how long it will take before you decide. Come and see them at the salon on Al Wasl Road, or{" "}
                <CircleLink href="/contact" className="text-[var(--terracotta)] underline decoration-[var(--terracotta)]/40 underline-offset-4 hover:decoration-[var(--terracotta)]">
                  ask us anything
                </CircleLink>
                .
              </p>
            </div>

            <div className="mt-10">
              <Chain />
            </div>
          </TextRise>

          {/* One photograph, in an arch on a rose mat with a gold line inside */}
          <div className="mx-auto w-full max-w-[420px] rounded-t-full border border-[var(--gold)]/60 bg-[var(--rose)] p-[14px]">
            <div className="rounded-t-full border border-[var(--gold)]/80 p-[3px]">
              <div className="arch relative aspect-[3/3.75]">
                <Image src={PHOTO.image} alt={PHOTO.name} fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover" />
              </div>
            </div>
          </div>
        </div>

        {/* Three promises, each under a double gold rule */}
        <ul className="mt-block grid gap-grid md:grid-cols-3">
          {PROMISES.map((p) => (
            <li key={p.title} className="border-t-[3px] border-double border-[var(--gold)] pt-6">
              <p className="font-deva text-[26px] leading-none text-[var(--terracotta)]">{p.n}</p>
              <h3 className="t-h3 mt-4">{p.title}</h3>
              <p className="t-small mt-2.5 max-w-[34ch]">{p.copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
