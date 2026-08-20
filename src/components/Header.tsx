import { CtaButton } from '@/components/ui/cta-button'
import { LanguageSwitcher } from '@/components/ui/language-switcher'
import { useLanguage } from '@/i18n/LanguageContext'
import { cn } from '@/lib/utils'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

export function Header() {
  const { t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  const navLinks = [
    { label: t.nav.services, href: '#services' },
    { label: t.nav.cases, href: '#cases' },
    { label: t.nav.process, href: '#process' },
    { label: t.nav.testimonials, href: '#testimonials' },
    { label: t.nav.contact, href: '#contact' },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          'mx-auto mt-3 flex w-[calc(100%-24px)] max-w-[1180px] items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:mt-4 sm:px-5',
          scrolled
            ? 'border-white/10 bg-[rgba(10,10,13,0.7)] shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl'
            : 'border-transparent bg-transparent',
        )}
      >
        <a href="#top" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#FA93FA] via-[#C967E8] to-[#983AD6] shadow-[0_0_18px_rgba(201,103,232,0.55)]">
            <span className="text-sm font-extrabold text-white">A</span>
          </span>
          <span className="font-display text-[15px] font-bold tracking-tight text-white">
            Akround <span className="text-white/50">PR</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <CtaButton href="#contact">{t.header.cta}</CtaButton>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            aria-label={open ? t.header.closeMenu : t.header.openMenu}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mx-auto mt-2 w-[calc(100%-24px)] max-w-[1180px] rounded-2xl border border-white/10 bg-[rgba(10,10,13,0.92)] p-4 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3.5 py-3 text-[15px] font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-3 border-t border-white/10 pt-4">
              <CtaButton
                href="#contact"
                onClick={() => setOpen(false)}
                className="w-full justify-center [&>a]:w-full [&>a]:justify-center"
              >
                {t.header.cta}
              </CtaButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
