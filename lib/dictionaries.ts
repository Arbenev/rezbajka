import type { Dictionary, Locale } from "@/content/types";
import { ru } from "@/content/ru";
import { sr } from "@/content/sr";

const dictionaries: Record<Locale, Dictionary> = { ru, sr };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
