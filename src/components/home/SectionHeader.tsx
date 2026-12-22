import { TextRise } from "./Motion";
import { Kicker } from "./Ornament";

/**
 * The one section header used across the page: a terracotta kicker over an
 * upright title on the left, a short description on the right.
 */
export function SectionHeader({
  title,
  description,
  kicker,
  deva,
  tone = "light",
  children,
}: {
  title: React.ReactNode;
  description: React.ReactNode;
  kicker?: React.ReactNode;
  deva?: string;
  tone?: "light" | "dark";
  children?: React.ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <TextRise className="grid gap-5 md:grid-cols-12 md:items-end md:gap-x-[var(--grid-x)]">
      <div className="md:col-span-7">
        {kicker && <Kicker deva={deva} tone={tone}>{kicker}</Kicker>}
        <h2 className={`t-h2 ${kicker ? "mt-4" : ""} ${dark ? "text-[var(--ivory)]" : ""}`}>{title}</h2>
      </div>
      <div className="md:col-span-4 md:col-start-9 md:pb-2">
        <p className={`text-[16px] leading-[1.6] ${dark ? "text-[var(--ivory)]/70" : "text-[var(--muted)]"}`}>
          {description}
        </p>
        {children}
      </div>
    </TextRise>
  );
}
