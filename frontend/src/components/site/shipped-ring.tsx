"use client";

import { useState, type CSSProperties, type ReactElement } from "react";

/**
 * Plaques hung round a slowly turning drum (pure CSS 3D, see .drum in globals.css).
 * Hover pauses it; keyboard focus swings the focused plaque to the front so it is never behind the drum.
 */
export default function ShippedRing({ cards }: { cards: ReactElement[] }) {
  const [focused, setFocused] = useState<number | null>(null);
  return (
    <div className="drum-stage pt-16" style={{ "--n": cards.length } as CSSProperties}>
      <ul
        className="drum"
        data-focused={focused !== null || undefined}
        style={focused !== null ? ({ "--at": focused } as CSSProperties) : undefined}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setFocused(null);
        }}
      >
        {cards.map((card, i) => (
          <li key={card.key} className="hinoki relative" style={{ "--i": i } as CSSProperties} onFocus={() => setFocused(i)}>
            {card}
          </li>
        ))}
      </ul>
    </div>
  );
}
