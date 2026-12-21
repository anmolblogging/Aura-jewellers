/** A small lotus, drawn in line like the marks on an old jeweller's box. */
export function Lotus({ className = "h-5 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 36" fill="none" stroke="currentColor" strokeWidth="1.1" className={className} aria-hidden="true">
      <path d="M28 4c-5 7-5 17 0 26 5-9 5-19 0-26Z" />
      <path d="M28 30c-4-6-11-10-18-10 2 6 9 10 18 10Z" />
      <path d="M28 30c4-6 11-10 18-10-2 6-9 10-18 10Z" />
      <path d="M28 30C22 24 13 21 3 23c5 5 14 8 25 7Z" opacity=".6" />
      <path d="M28 30c6-6 15-9 25-7-5 5-14 8-25 7Z" opacity=".6" />
      <path d="M14 33h28" />
    </svg>
  );
}

/** Lotus between two gold rules, to open a section or close one. */
export function Divider({ label, className = "" }: { label?: React.ReactNode; className?: string }) {
  return (
    <div className={`flex items-center gap-4 text-[var(--gold)] ${className}`} aria-hidden={label ? undefined : true}>
      <span className="h-px flex-1 bg-[linear-gradient(90deg,transparent,currentColor)] opacity-60" />
      {label ? <span className="font-deva text-[15px] text-[var(--terracotta)]">{label}</span> : <Lotus />}
      <span className="h-px flex-1 bg-[linear-gradient(270deg,transparent,currentColor)] opacity-60" />
    </div>
  );
}

/** Terracotta kicker above a title, with an optional word in Devanagari. */
export function Kicker({ children, tone = "light" }: { children: React.ReactNode; deva?: string; tone?: "light" | "dark" }) {
  return (
    <p className={`t-kicker flex items-center gap-3 ${tone === "dark" ? "text-[var(--gold-soft)]" : ""}`}>
      <span>{children}</span>
    </p>
  );
}
