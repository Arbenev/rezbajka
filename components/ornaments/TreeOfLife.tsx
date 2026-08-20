interface TreeOfLifeProps {
  className?: string;
}

/** Stylized dryevo života — symmetric trunk with curling branch pairs, mirrored rather than hand-duplicated. */
export function TreeOfLife({ className }: TreeOfLifeProps) {
  const branch = (y: number) => (
    <path
      d={`M50 ${y} C 62 ${y}, 66 ${y - 10}, 60 ${y - 16} C 56 ${y - 20}, 60 ${y - 22}, 66 ${y - 20}`}
      stroke="currentColor"
      strokeWidth="2.2"
      fill="none"
      strokeLinecap="round"
    />
  );

  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
      <path d="M50 88 L50 20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="50" cy="14" r="6" fill="currentColor" />
      {[76, 62, 48, 34].map((y) => (
        <g key={y}>
          {branch(y)}
          <g transform="scale(-1 1) translate(-100 0)">{branch(y)}</g>
        </g>
      ))}
      <path d="M38 88 C 38 78, 62 78, 62 88" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}
