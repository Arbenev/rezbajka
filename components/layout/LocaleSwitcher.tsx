"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { LOCALES, type Locale } from "@/content/types";

interface LocaleSwitcherProps {
  locale: Locale;
  label: string;
}

export function LocaleSwitcher({ locale, label }: LocaleSwitcherProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const rest = pathname.split("/").slice(2).join("/"); // drop the /<locale> segment
  const query = searchParams.toString();

  return (
    <nav aria-label={label} className="flex items-center gap-1 rounded-full border border-rule p-1">
      {LOCALES.map((l) => {
        const href = `/${l}${rest ? `/${rest}` : ""}${query ? `?${query}` : ""}`;
        const active = l === locale;
        return (
          <Link
            key={l}
            href={href}
            aria-current={active ? "true" : undefined}
            className={`rounded-full px-3 py-1 text-xs font-medium uppercase tracking-wide transition-colors ${
              active ? "bg-graphite-900 text-paper-on-graphite" : "text-muted hover:text-ink"
            }`}
          >
            {l}
          </Link>
        );
      })}
    </nav>
  );
}
