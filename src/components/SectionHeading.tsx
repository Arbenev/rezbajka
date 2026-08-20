import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionKicker({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-dark">
      <span className="h-1.5 w-1.5 rounded-full bg-amber" />
      {children}
    </span>
  );
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
}: {
  kicker: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center mx-auto" : ""}>
      <Reveal>
        <SectionKicker>{kicker}</SectionKicker>
      </Reveal>
      <Reveal delay={0.05}>
        <h2
          className={`mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-tight text-balance ${
            align === "center" ? "max-w-2xl mx-auto" : "max-w-xl"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p
            className={`mt-4 text-ink-soft leading-relaxed ${
              align === "center" ? "max-w-lg mx-auto" : "max-w-md"
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
