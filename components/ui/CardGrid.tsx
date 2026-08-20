import type { ReactNode } from "react";

interface CardGridProps {
  label: ReactNode;
  children: ReactNode;
}

export function CardGrid({ label, children }: CardGridProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-[280px_repeat(3,1fr)]">
      {label}
      {children}
    </div>
  );
}
