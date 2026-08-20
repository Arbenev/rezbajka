import { Container } from '@/components/ui/container'
import { SectionBadge } from '@/components/ui/section-badge'
import { useLanguage } from '@/i18n/LanguageContext'
import { cn } from '@/lib/utils'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { useState } from 'react'

export function Faq() {
  const { t } = useLanguage()
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <Container className="max-w-3xl!">
        <div className="flex flex-col items-center text-center">
          <SectionBadge>{t.faq.badge}</SectionBadge>
          <h2 className="font-display text-balance mt-5 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {t.faq.heading}
          </h2>
        </div>

        <div className="mt-12 flex flex-col gap-3">
          {t.faq.items.map((faq, i) => {
            const isOpen = open === i
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-[15px] font-semibold text-white sm:text-base">
                    {faq.question}
                  </span>
                  <span
                    className={cn(
                      'flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-transform duration-300',
                      isOpen && 'rotate-45 border-white/0 bg-gradient-to-br from-[#FA93FA] to-[#983AD6]',
                    )}
                  >
                    <Plus className="h-3.5 w-3.5 text-white" strokeWidth={2.5} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-[15px] leading-relaxed text-white/65">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
