import { Container } from '@/components/ui/container'
import { GlassCard } from '@/components/ui/glass-card'
import { SectionBadge } from '@/components/ui/section-badge'
import { useLanguage } from '@/i18n/LanguageContext'
import { motion } from 'motion/react'

export function Testimonials() {
  const { t } = useLanguage()

  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <Container>
        <div className="flex flex-col items-center text-center">
          <SectionBadge>{t.testimonials.badge}</SectionBadge>
          <h2 className="font-display text-balance mt-5 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {t.testimonials.heading}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {t.testimonials.items.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: i * 0.08 }}
            >
              <GlassCard className="flex h-full flex-col p-7">
                <p className="grow text-[15px] leading-relaxed text-white/75">“{item.quote}”</p>
                <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FA93FA] via-[#C967E8] to-[#983AD6] text-xs font-bold text-white">
                    {item.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{item.name}</p>
                    <p className="text-xs text-white/55">{item.role}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
