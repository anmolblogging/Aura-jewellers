import { Lotus } from "./Ornament";

/* What the house makes, in English and in Devanagari, as on an old shop board */
const WORDS = [
  { en: "Temple Necklaces", hi: "हार" },
  { en: "Rani Haars", hi: "रानी हार" },
  { en: "Jhumkas", hi: "झुमके" },
  { en: "Bangles", hi: "कंगन" },
  { en: "Rings", hi: "अंगूठी" },
  { en: "Bridal Sets", hi: "दुल्हन" },
];

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {WORDS.map((w) => (
        <span key={w.en} className="flex items-center gap-6 pr-6 md:gap-9 md:pr-9">
          <span className="whitespace-nowrap font-serif-display text-[30px] italic font-light md:text-[46px]">{w.en}</span>
          <span className="whitespace-nowrap font-deva text-[22px] text-[var(--gold-soft)] md:text-[32px]">{w.hi}</span>
          <Lotus className="h-5 w-8 text-[var(--gold-soft)] md:h-7 md:w-10" />
        </span>
      ))}
    </div>
  );
}

/** A terracotta band of words that drifts sideways between the hero and the collection. */
export function Marquee() {
  return (
    <div className="relative z-10 overflow-hidden border-y-[3px] border-double border-[var(--gold)] bg-[var(--terracotta)] py-4 text-[var(--ivory)] md:py-5">
      <div className="ticker flex w-max" aria-hidden="true">
        <Row />
        <Row />
      </div>
      <p className="sr-only">Temple necklaces, rani haars, jhumkas, bangles, rings and bridal sets</p>
    </div>
  );
}
