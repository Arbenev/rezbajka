import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { unbounded, ptSans, yesevaOne } from "@/lib/fonts";
import { LOCALES, type Locale } from "@/content/types";
import { buildMetadata, organizationJsonLd, serviceJsonLd } from "@/lib/seo";
import "../globals.css";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) return {};
  return buildMetadata(locale as Locale);
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) notFound();
  const loc = locale as Locale;

  const jsonLd = [organizationJsonLd(loc), serviceJsonLd(loc)];

  return (
    <html lang={locale} className={`${unbounded.variable} ${ptSans.variable} ${yesevaOne.variable}`}>
      <body className="font-body">
        {children}
        {jsonLd.map((data) => (
          <script
            key={data["@type"]}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
          />
        ))}
      </body>
    </html>
  );
}
