interface RosetteProps {
  className?: string;
  rays?: number;
}

/** Sun rosette — the recurring "розетка-солнце" motif, built from rotated primitives, not freeform paths. */
export function Rosette({ className, rays = 12 }: RosetteProps) {
  const points = Array.from({ length: rays }, (_, i) => (360 / rays) * i);
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="14" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="4" fill="currentColor" />
      {points.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 50 50)`}>
          <path
            d="M50 32 L53.2 24 L50 16 L46.8 24 Z"
            fill="currentColor"
          />
        </g>
      ))}
    </svg>
  );
}
