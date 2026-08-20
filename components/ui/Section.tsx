import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  className?: string;
  tone?: "paper" | "graphite";
  children: ReactNode;
}

export function Section({ id, className = "", tone = "paper", children }: SectionProps) {
  const toneClass = tone === "graphite" ? "bg-graphite-900 text-paper-on-graphite" : "";
  return (
    <section id={id} className={`py-20 md:py-28 ${toneClass} ${className}`.trim()}>
      <div className="wrap">{children}</div>
    </section>
  );
}

interface SectionHeadProps {
  eyebrow: string;
  title: string;
  lede?: string;
  onDark?: boolean;
  className?: string;
}

export function SectionHead({ eyebrow, title, lede, onDark, className = "" }: SectionHeadProps) {
  return (
    <div className={`flex flex-col gap-4 ${className}`.trim()}>
      <p className="eyebrow" data-on={onDark ? "dark" : undefined}>
        {eyebrow}
      </p>
      <h2 className="h-section">{title}</h2>
      {lede ? (
        <p className="lede" data-on={onDark ? "dark" : undefined}>
          {lede}
        </p>
      ) : null}
    </div>
  );
}
