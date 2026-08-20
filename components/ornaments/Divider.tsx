interface DividerProps {
  variant?: 1 | 2 | 3;
  className?: string;
}

/** Line-art rule between sections — three center motifs, one shared line. */
export function Divider({ variant = 1, className = "" }: DividerProps) {
  return (
    <svg
      viewBox="0 0 240 24"
      preserveAspectRatio="none"
      className={`h-6 w-full text-rule ${className}`}
      aria-hidden="true"
    >
      <line x1="0" y1="12" x2="98" y2="12" stroke="currentColor" strokeWidth="1" />
      <line x1="142" y1="12" x2="240" y2="12" stroke="currentColor" strokeWidth="1" />

      {variant === 1 && (
        <path
          d="M120 3 L129 12 L120 21 L111 12 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-copper-ink"
        />
      )}

      {variant === 2 && (
        <g className="text-copper-ink">
          <circle cx="120" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="1.2" />
          {Array.from({ length: 8 }, (_, i) => (45 * i)).map((deg) => (
            <line
              key={deg}
              x1="120"
              y1="12"
              x2="120"
              y2="4"
              stroke="currentColor"
              strokeWidth="1"
              transform={`rotate(${deg} 120 12)`}
            />
          ))}
        </g>
      )}

      {variant === 3 && (
        <g className="text-copper-ink" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
          <path d="M120 12 C 113 12, 111 5, 104 5" />
          <path d="M120 12 C 127 12, 129 19, 136 19" />
          <circle cx="120" cy="12" r="2" fill="currentColor" stroke="none" />
        </g>
      )}
    </svg>
  );
}
