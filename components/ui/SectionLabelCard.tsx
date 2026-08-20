import type { ReactNode } from "react";

interface SectionLabelCardProps {
  title: string;
  text: string;
  icon?: ReactNode;
}

export function SectionLabelCard({ title, text, icon }: SectionLabelCardProps) {
  return (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] bg-graphite-900 p-7 text-paper-on-graphite shadow-[var(--shadow-raised)] lg:min-h-[280px]">
      {icon ? (
        <div className="absolute -right-6 -top-6 h-28 w-28 text-copper-glow/25" aria-hidden="true">
          {icon}
        </div>
      ) : null}
      <p className="h-card relative">{title}</p>
      <p className="relative mt-6 text-sm leading-relaxed text-muted-on-graphite">{text}</p>
    </div>
  );
}
