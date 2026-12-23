import Image from "next/image";
import { CircleLink } from "../CircleLink";
import { TextRise } from "../home/Motion";


const PROMISES = [
  { n: "१", title: "Crafted earlier", copy: "Fraser & Hawes crafted these pieces years ago, before silver's recent rise in market value. Every gram of solid 925 bullion was cast and hand-chased at historical metal rates." },
  { n: "२", title: "Never sold", copy: "Preserved securely in sealed velvet and cedar casings within our private vault. Never displayed in commercial retail turnover or subjected to surface wear." },
  { n: "३", title: "Released now", copy: "Rather than recalculating at modern inflated market valuations, we pass that original silver advantage directly on to our collectors with up to 50% benefit." },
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
            <p className="t-kicker">Our story</p>
            <h2 className="t-h2 mt-4">How these pieces came to be here</h2>

            <div className="t-body mt-6 max-w-[600px] space-y-5">
              <p>
                We made these pieces years ago, before silver&apos;s price rise, and kept them in our vault. Now we&apos;re passing that on, with up to 50% off, until 31 October.
              </p>
              <p>
                Every piece is solid 925 sterling silver, chased by hand, hallmarked and recorded in our ledger before it leaves us. No restocks at this price: once these are gone, they&apos;re gone. Something we haven&apos;t covered?{" "}
                <CircleLink href="/contact" className="text-[var(--terracotta)] underline decoration-[var(--terracotta)]/40 underline-offset-4 hover:decoration-[var(--terracotta)]">
                  Write to us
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
                <Image src="/silver/heritage_workshop.jpg" alt="The Fraser & Hawes workshop" fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover" />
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
