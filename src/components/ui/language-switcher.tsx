import { useLanguage } from '@/i18n/LanguageContext'
import { LANGUAGES } from '@/i18n/translations'
import { cn } from '@/lib/utils'

export function LanguageSwitcher({ className }: { className?: string }) {
  const { language, setLanguage } = useLanguage()

  return (
    <div
      className={cn(
        'inline-flex items-center gap-0.5 rounded-full border border-white/10 bg-white/5 p-0.5',
        className,
      )}
    >
      {LANGUAGES.map((lang) => {
        const active = lang.code === language
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => setLanguage(lang.code)}
            aria-pressed={active}
            className={cn(
              'rounded-full px-2.5 py-1 text-xs font-semibold transition-colors',
              active ? 'bg-white text-black' : 'text-white/50 hover:text-white',
            )}
          >
            {lang.label}
          </button>
        )
      })}
    </div>
  )
}
