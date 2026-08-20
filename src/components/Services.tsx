import { Container } from '@/components/ui/container'
import { GlassCard } from '@/components/ui/glass-card'
import { SectionBadge } from '@/components/ui/section-badge'
import { useLanguage } from '@/i18n/LanguageContext'
import { motion } from 'motion/react'
import { Bot, Cable, LayoutTemplate, Workflow, type LucideIcon } from 'lucide-react'

const ICONS: LucideIcon[] = [Workflow, Bot, Cable, LayoutTemplate]

export function Services() {
  const { t } = useLanguage()

  return (
    <section id="services" className="relative py-24 sm:py-32">
      <Container>
        <div className="flex flex-col items-center text-center">
          <SectionBadge>{t.services.badge}</SectionBadge>
          <h2 className="font-display text-balance mt-5 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {t.services.heading}
          </h2>
          <p className="text-balance mt-4 max-w-xl text-lg text-white/70">{t.services.subheading}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {t.services.items.map((service, i) => {
            const Icon = ICONS[i]
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: (i % 2) * 0.08 }}
              >
                <GlassCard className="group h-full p-7 transition-colors duration-300 hover:border-white/20 sm:p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FA93FA] via-[#C967E8] to-[#983AD6] shadow-[0_0_24px_rgba(201,103,232,0.35)]">
                    <Icon className="h-6 w-6 text-white" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-display mt-5 text-xl font-bold text-white">{service.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-white/65">{service.description}</p>
                  <ul className="mt-5 flex flex-col gap-2 border-t border-white/10 pt-5">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-white/70">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gradient-to-br from-[#FA93FA] to-[#983AD6]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
