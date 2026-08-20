import Link from "next/link";
import { Suspense } from "react";
import type { Dictionary, Locale } from "@/content/types";
import { LocaleSwitcher } from "./LocaleSwitcher";

interface HeaderProps {
  dict: Dictionary;
  locale: Locale;
}

export function Header({ dict, locale }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-rule/70 bg-paper/85 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4 md:h-20">
        <Link href={`/${locale}`} className="font-display text-lg font-700 tracking-tight text-ink">
          {dict.header.logoLabel}
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-rule px-1 py-1 lg:flex">
          {dict.header.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-1.5 text-sm text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Suspense fallback={<div className="h-8 w-[88px] rounded-full border border-rule" aria-hidden="true" />}>
            <LocaleSwitcher locale={locale} label={dict.localeSwitchLabel} />
          </Suspense>
          <Link
            href="?#cta"
            className="hidden items-center rounded-full bg-copper-fill px-4 py-2 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            {dict.header.cta}
          </Link>
        </div>
      </div>
    </header>
  );
}
