import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import { BackgroundBlobs } from "@/components/BackgroundBlobs";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Резбайка — дизайн-файлы для лазерной резки и 3D печати",
  description:
    "Мастерская авторских дизайн-файлов: заборы и ворота для лазерной резки, а также подарочная упаковка, предметы интерьера и фигурки на заказ для 3D печати. Со вкусом, с юмором, немного по-сказочному.",
  keywords: [
    "лазерная резка заборы",
    "дизайн ворот на заказ",
    "3D печать фигурки на заказ",
    "файлы для лазерной резки",
    "дизайн интерьера 3D печать",
  ],
  openGraph: {
    title: "Резбайка — дизайн-файлы для лазерной резки и 3D печати",
    description:
      "Авторские дизайн-файлы для лазерной резки заборов и ворот, 3D печати подарков, интерьера и фигурок на заказ.",
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${playfair.variable} ${manrope.variable} scroll-pt-24`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink antialiased selection:bg-amber selection:text-cream">
        <BackgroundBlobs />
        {children}
      </body>
    </html>
  );
}
