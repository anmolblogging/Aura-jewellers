/** Line-drawn lotus mandala, drawn in code so it can take any colour. */
export function Mandala({ className = "", petals = 16 }: { className?: string; petals?: number }) {
  const step = 360 / petals;
  return (
    <svg viewBox="-100 -100 200 200" fill="none" stroke="currentColor" className={className} aria-hidden="true">
      <circle r="96" strokeWidth="0.5" />
      <circle r="90" strokeWidth="0.35" strokeDasharray="1.5 3" />
      {Array.from({ length: petals }, (_, i) => (
        <g key={i} transform={`rotate(${i * step})`}>
          <path d="M0 -86 C 10 -70, 10 -54, 0 -42 C -10 -54, -10 -70, 0 -86 Z" strokeWidth="0.6" />
          <path d="M0 -78 C 5 -68, 5 -58, 0 -50" strokeWidth="0.4" />
          <circle cy="-36" r="1.6" fill="currentColor" stroke="none" />
        </g>
      ))}
      {Array.from({ length: petals / 2 }, (_, i) => (
        <g key={`in-${i}`} transform={`rotate(${i * step * 2 + step / 2})`}>
          <path d="M0 -32 C 8 -22, 8 -12, 0 -6 C -8 -12, -8 -22, 0 -32 Z" strokeWidth="0.55" />
        </g>
      ))}
      <circle r="5" strokeWidth="0.6" />
    </svg>
  );
}

/** Small four-point star used as a divider glyph. */
export function Spark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <path d="M10 0 C 11 7, 13 9, 20 10 C 13 11, 11 13, 10 20 C 9 13, 7 11, 0 10 C 7 9, 9 7, 10 0 Z" fill="currentColor" />
    </svg>
  );
}
