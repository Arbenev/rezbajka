import Link from "next/link";
import type { Dictionary, Locale } from "@/content/types";

interface FooterProps {
  dict: Dictionary;
  locale: Locale;
}

export function Footer({ dict, locale }: FooterProps) {
  return (
    <footer className="border-t border-rule bg-graphite-900 text-paper-on-graphite">
      <div className="wrap flex flex-col gap-10 py-16 md:flex-row md:justify-between">
        <div className="flex flex-col gap-3">
          <p className="font-display text-lg font-700">{dict.header.logoLabel}</p>
          <p className="max-w-xs text-sm text-muted-on-graphite">{dict.footer.tagline}</p>
          <p className="text-sm text-muted-on-graphite">{dict.footer.location}</p>
        </div>

        <div className="flex flex-col gap-3">
          <p className="eyebrow" data-on="dark">
            {dict.footer.contactsTitle}
          </p>
          <a href={`mailto:${dict.footer.email}`} className="text-sm hover:text-copper-glow">
            {dict.footer.email}
          </a>
          <div className="flex gap-4">
            {dict.footer.messengers.map((m) => (
              <a key={m.href} href={m.href} className="text-sm hover:text-copper-glow">
                {m.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3">
          <nav className="flex flex-col gap-2">
            {dict.header.nav.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-muted-on-graphite hover:text-paper-on-graphite">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="wrap flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-muted-on-graphite md:flex-row md:justify-between">
        <p>{dict.footer.copyright}</p>
        <p>{locale.toUpperCase()}</p>
      </div>
    </footer>
  );
}
