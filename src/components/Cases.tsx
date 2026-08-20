import { Container } from '@/components/ui/container'
import { GlassCard } from '@/components/ui/glass-card'
import { SectionBadge } from '@/components/ui/section-badge'
import { useLanguage } from '@/i18n/LanguageContext'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

export function Cases() {
  const { t } = useLanguage()

  return (
    <section id="cases" className="relative py-24 sm:py-32">
      <Container>
        <div className="flex flex-col items-center text-center">
          <SectionBadge>{t.cases.badge}</SectionBadge>
          <h2 className="font-display text-balance mt-5 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {t.cases.heading}
          </h2>
          <p className="text-balance mt-4 max-w-xl text-lg text-white/70">{t.cases.subheading}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {t.cases.items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: i * 0.08 }}
            >
              <GlassCard className="group flex h-full flex-col p-7 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wide text-white/50 uppercase">{item.tag}</span>
                  <ArrowUpRight className="h-4 w-4 text-white/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white/70" />
                </div>
                <h3 className="font-display mt-4 text-xl leading-snug font-bold text-white">{item.title}</h3>
                <p className="mt-3 grow text-[15px] leading-relaxed text-white/65">{item.description}</p>
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                  {item.metrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="text-transparent bg-clip-text bg-gradient-to-r from-[#FA93FA] to-[#983AD6] text-xl font-bold">
                        {metric.value}
                      </p>
                      <p className="mt-0.5 text-xs text-white/50">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
