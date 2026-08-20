import { Unbounded, PT_Sans, Yeseva_One } from "next/font/google";

export const unbounded = Unbounded({
  subsets: ["latin", "cyrillic", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-unbounded",
  display: "swap",
});

export const ptSans = PT_Sans({
  subsets: ["latin", "cyrillic", "latin-ext"],
  weight: ["400", "700"],
  variable: "--font-pt-sans",
  display: "swap",
});

export const yesevaOne = Yeseva_One({
  subsets: ["latin", "cyrillic", "latin-ext"],
  weight: "400",
  variable: "--font-yeseva",
  display: "swap",
});
