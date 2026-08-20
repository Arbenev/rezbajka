import { Container } from '@/components/ui/container'
import { SectionBadge } from '@/components/ui/section-badge'
import { useLanguage } from '@/i18n/LanguageContext'
import { motion } from 'motion/react'

export function Process() {
  const { t } = useLanguage()

  return (
    <section id="process" className="relative py-24 sm:py-32">
      <Container>
        <div className="flex flex-col items-center text-center">
          <SectionBadge>{t.process.badge}</SectionBadge>
          <h2 className="font-display text-balance mt-5 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {t.process.heading}
          </h2>
          <p className="text-balance mt-4 max-w-xl text-lg text-white/70">{t.process.subheading}</p>
        </div>

        <div className="relative mt-16">
          <div className="absolute top-6 right-0 left-0 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block" />
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {t.process.steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: i * 0.1 }}
                className="relative flex flex-col items-start"
              >
                <span className="font-display relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#0a0a0d] text-sm font-bold text-transparent bg-clip-text bg-gradient-to-br from-[#FA93FA] via-[#C967E8] to-[#983AD6]">
                  {step.number}
                </span>
                <h3 className="font-display mt-5 text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/65">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
