import type { ReactNode } from "react";
import { ArrowLink } from "./ArrowLink";

interface ContentCardProps {
  icon?: ReactNode;
  title: string;
  description: string;
  chips?: readonly string[];
  href?: string;
  linkLabel?: string;
}

export function ContentCard({ icon, title, description, chips, href, linkLabel }: ContentCardProps) {
  return (
    <div className="flex flex-col gap-5 rounded-[var(--radius-card)] bg-paper-raised p-7 shadow-[var(--shadow-card)] transition-shadow duration-200 hover:shadow-[var(--shadow-raised)]">
      {icon ? (
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-copper-fill/15 text-copper-ink" aria-hidden="true">
          {icon}
        </div>
      ) : null}
      <div className="flex flex-col gap-2">
        <h3 className="h-card">{title}</h3>
        <p className="text-sm leading-relaxed text-muted">{description}</p>
      </div>
      {chips && chips.length > 0 ? (
        <ul className="flex flex-wrap gap-2">
          {chips.map((chip) => (
            <li key={chip} className="rounded-full border border-rule px-3 py-1 text-xs text-muted">
              {chip}
            </li>
          ))}
        </ul>
      ) : null}
      {href && linkLabel ? (
        <div className="mt-auto pt-2">
          <ArrowLink href={href} label={linkLabel} />
        </div>
      ) : null}
    </div>
  );
}
