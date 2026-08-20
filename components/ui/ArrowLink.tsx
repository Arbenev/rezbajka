import Link from "next/link";

interface ArrowLinkProps {
  href: string;
  label: string;
  onDark?: boolean;
}

export function ArrowLink({ href, label, onDark }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 text-sm font-medium transition-colors ${
        onDark ? "text-paper-on-graphite hover:text-copper-glow" : "text-ink hover:text-copper-ink"
      }`}
    >
      <span>{label}</span>
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
          onDark
            ? "border-white/20 group-hover:border-copper-glow"
            : "border-rule group-hover:border-copper-ink"
        }`}
        aria-hidden="true"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M3 11 11 3M11 3H4.5M11 3v6.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </Link>
  );
}
