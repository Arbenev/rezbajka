import type { Metadata } from "next";
import { LOCALES, type Locale } from "@/content/types";
import { getDictionary } from "./dictionaries";

// No production domain yet — see PLAN.md "Ждём от вас". Set
// NEXT_PUBLIC_SITE_URL at deploy time; this placeholder keeps metadata
// (canonical, hreflang, OG) valid and internally consistent until then.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rezbajka.example").replace(/\/$/, "");

const OG_LOCALE: Record<Locale, string> = {
  ru: "ru_RU",
  sr: "sr_RS",
};

export function buildMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  const path = `/${locale}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: path,
      languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}`])),
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      url: path,
      siteName: dict.header.logoLabel,
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
    },
  };
}

export function organizationJsonLd(locale: Locale) {
  const dict = getDictionary(locale);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: dict.header.logoLabel,
    url: `${SITE_URL}/${locale}`,
    email: dict.footer.email,
    description: dict.meta.description,
  };
}

export function serviceJsonLd(locale: Locale) {
  const dict = getDictionary(locale);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: dict.meta.title,
    description: dict.meta.description,
    provider: {
      "@type": "Organization",
      name: dict.header.logoLabel,
    },
    areaServed: "Worldwide",
  };
}
