import Link from "next/link";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "onDark";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-medium " +
  "transition-transform duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 " +
  "font-body disabled:opacity-60 disabled:pointer-events-none disabled:translate-y-0";

const variants: Record<Variant, string> = {
  primary: "bg-copper-fill text-ink shadow-[var(--shadow-card)] hover:brightness-105",
  secondary: "border border-rule text-ink hover:border-copper-ink hover:text-copper-ink",
  onDark:
    "border border-white/20 text-paper-on-graphite hover:border-copper-glow hover:text-copper-glow",
};

interface ButtonLinkProps {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}

export function ButtonLink({ href, variant = "primary", className = "", children }: ButtonLinkProps) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`.trim()}>
      {children}
    </Link>
  );
}

interface ButtonElProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export function Button({ variant = "primary", className = "", children, ...rest }: ButtonElProps) {
  return (
    <button className={`${base} ${variants[variant]} ${className ?? ""}`.trim()} {...rest}>
      {children}
    </button>
  );
}
