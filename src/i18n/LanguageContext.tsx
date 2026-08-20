import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { translations, type Language, type Translation } from '@/i18n/translations'

const STORAGE_KEY = 'akround-lang'

function detectInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'ru'

  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'ru' || stored === 'sr') return stored

  return navigator.language.toLowerCase().startsWith('sr') ? 'sr' : 'ru'
}

type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  t: Translation
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(detectInitialLanguage)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, language)
    document.documentElement.lang = language === 'sr' ? 'sr-Latn' : 'ru'
    document.title = translations[language].meta.title

    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', translations[language].meta.description)
  }, [language])

  const value = useMemo(() => ({ language, setLanguage, t: translations[language] }), [language])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider')
  return ctx
}
