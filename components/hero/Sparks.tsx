// Hand-placed, not random — deterministic markup keeps server and client
// output identical, and rules out any hydration mismatch.
const SPARKS = [
  { left: "18%", bottom: "8%", size: 3, delay: "0s", duration: "4.2s" },
  { left: "72%", bottom: "14%", size: 2, delay: "1.1s", duration: "5s" },
  { left: "38%", bottom: "4%", size: 2.5, delay: "2.3s", duration: "4.6s" },
  { left: "85%", bottom: "22%", size: 2, delay: "0.6s", duration: "5.4s" },
  { left: "55%", bottom: "10%", size: 3, delay: "3.1s", duration: "4.8s" },
  { left: "10%", bottom: "26%", size: 2, delay: "1.8s", duration: "5.2s" },
];

export function Sparks() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden="true">
      {SPARKS.map((s, i) => (
        <span
          key={i}
          className="hero-spark absolute rounded-full bg-spark"
          style={{
            left: s.left,
            bottom: s.bottom,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
            animationDuration: s.duration,
            boxShadow: "0 0 6px 1px var(--spark)",
          }}
        />
      ))}
    </div>
  );
}
