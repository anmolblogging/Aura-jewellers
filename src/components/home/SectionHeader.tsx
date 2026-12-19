import { TextRise } from "./Motion";

/**
 * The one section header used across the page: title on the left, a short
 * description on the right, aligned on their last lines.
 */
export function SectionHeader({
  title,
  description,
  tone = "light",
  children,
}: {
  title: React.ReactNode;
  description: React.ReactNode;
  tone?: "light" | "dark";
  children?: React.ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <TextRise className="grid gap-6 md:grid-cols-12 md:items-start md:gap-8">
      <h2 className={`t-h2 md:col-span-7 ${dark ? "text-[var(--ivory)]" : ""}`}>{title}</h2>
      <div className="md:col-span-4 md:col-start-9 md:pt-3">
        <p className={`text-[15px] font-light leading-[1.8] ${dark ? "text-[var(--ivory)]/75" : "text-[var(--muted)]"}`}>
          {description}
        </p>
        {children}
      </div>
    </TextRise>
  );
}
