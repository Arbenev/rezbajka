"use client";

import { useId } from "react";

interface KilimBorderProps {
  className?: string;
  /** Tile size in SVG user units — bigger reads as a bolder weave from a distance. */
  tile?: number;
}

/**
 * Repeating stepped-diamond weave in the spirit of a Pirot kilim border.
 * Renders as a full-bleed <svg><pattern> rect, meant to sit behind a card
 * or section as a faint texture — pair with low opacity on the wrapper.
 */
export function KilimBorder({ className, tile = 28 }: KilimBorderProps) {
  const id = useId().replace(/:/g, "");
  const half = tile / 2;

  return (
    <svg className={className} aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <pattern id={`kilim-${id}`} width={tile} height={tile} patternUnits="userSpaceOnUse">
          <path
            d={`M0 ${half} L${half / 2} 0 L${half} ${half / 2} L${half * 1.5} 0 L${tile} ${half} L${half * 1.5} ${tile} L${half} ${half * 1.5} L${half / 2} ${tile} Z`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.55"
          />
          <circle cx={half} cy={half} r={tile * 0.06} fill="currentColor" opacity="0.55" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#kilim-${id})`} />
    </svg>
  );
}
