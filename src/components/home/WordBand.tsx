import { Spark } from "./Ornaments";

const WORDS = ["Temple work", "Rani haars", "Jhumkas", "Chaand balis", "Antique finish", "Bridal sets", "Cocktail rings", "Carved bangles"];

export function WordBand() {
  return (
    <div className="overflow-hidden border-y border-[var(--gold)]/30 bg-[var(--accent)] py-4 text-[var(--accent-ink)]" aria-hidden="true">
      <div className="animate-band">
        {[...WORDS, ...WORDS].map((w, i) => (
          <span key={i} className="flex shrink-0 items-center gap-8 pr-8 font-accent text-[18px] tracking-[0.06em]">
            {w}
            <Spark className="h-3 w-3 text-[var(--gold-soft)]" />
          </span>
        ))}
      </div>
    </div>
  );
}
