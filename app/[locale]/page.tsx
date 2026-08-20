import { notFound } from "next/navigation";
import { LOCALES, type Locale } from "@/content/types";
import { getDictionary } from "@/lib/dictionaries";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Story } from "@/components/sections/Story";
import { Metal } from "@/components/sections/Metal";
import { Printing } from "@/components/sections/Printing";
import { Process } from "@/components/sections/Process";
import { Why } from "@/components/sections/Why";
import { CtaForm } from "@/components/sections/CtaForm";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) notFound();
  const dict = getDictionary(locale as Locale);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-copper-fill focus:px-4 focus:py-2 focus:text-ink">
        {dict.skipToContent}
      </a>
      <Header dict={dict} locale={locale as Locale} />
      <main id="main">
        <Hero dict={dict} />
        <Story dict={dict} />
        <Metal dict={dict} />
        <Printing dict={dict} />
        <Process dict={dict} />
        <Why dict={dict} />
        <CtaForm dict={dict} />
      </main>
      <Footer dict={dict} locale={locale as Locale} />
    </>
  );
}
