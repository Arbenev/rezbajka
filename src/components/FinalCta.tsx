import { Container } from '@/components/ui/container'
import { CtaButton } from '@/components/ui/cta-button'
import { useLanguage } from '@/i18n/LanguageContext'
import { motion } from 'motion/react'

export function FinalCta() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] px-6 py-16 text-center sm:px-16 sm:py-20"
        >
          <div className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#983AD6]/25 blur-[140px]" />

          <div className="relative">
            <h2 className="font-display text-balance mx-auto max-w-xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {t.finalCta.heading}
            </h2>
            <p className="text-balance mx-auto mt-4 max-w-lg text-lg text-white/70">{t.finalCta.subheading}</p>
            <div className="mt-9 flex justify-center">
              <CtaButton href="mailto:hello@akroundpr.rs" size="lg">
                {t.finalCta.cta}
              </CtaButton>
            </div>
            <p className="mt-5 text-sm text-white/45">{t.finalCta.note}</p>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
