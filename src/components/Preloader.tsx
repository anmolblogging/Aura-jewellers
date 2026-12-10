"use client";

import { useEffect, useState } from "react";

export function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 2300);
    return () => clearTimeout(timer);
  }, []);

  if (done) return null;

  const letters = ["A", "U", "R", "A"];

  return (
    <div className="pl-root" aria-hidden="true">
      <div className="pl-inner">
        <div className="pl-word">
          {letters.map((char, idx) => (
            <span
              key={char + idx}
              style={{ animationDelay: `${0.12 + idx * 0.07}s` }}
            >
              {char}
            </span>
          ))}
        </div>
      </div>
      <div className="pl-line" />
    </div>
  );
}
