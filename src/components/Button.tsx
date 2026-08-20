import type { AnchorHTMLAttributes, ReactNode } from "react";
import { IconArrowUpRight } from "./icons";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  size?: "md" | "lg";
  withArrow?: boolean;
};

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-cream";

const variants: Record<string, string> = {
  primary:
    "bg-amber text-cream hover:bg-amber-dark shadow-[0_8px_22px_-10px_rgba(221,127,61,0.45)] hover:shadow-[0_10px_26px_-8px_rgba(221,127,61,0.5)] hover:-translate-y-0.5",
  outline:
    "border-2 border-ink/15 text-ink hover:border-amber hover:text-amber-dark",
  ghost: "text-ink hover:text-amber-dark",
};

const sizes: Record<string, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  withArrow = false,
  className = "",
  ...rest
}: Props) {
  return (
    <a
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
      {withArrow && (
        <IconArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </a>
  );
}
