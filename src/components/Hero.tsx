import { Container } from '@/components/ui/container'
import { CtaButton } from '@/components/ui/cta-button'
import { useHlsVideo } from '@/hooks/use-hls-video'
import { useLanguage } from '@/i18n/LanguageContext'
import { Zap } from 'lucide-react'
import { motion } from 'motion/react'

const HLS_SRC =
  'https://customer-cbeadsgr09pnsezs.cloudflarestream.com/697945ca6b876878dba3b23fbd2f1561/manifest/video.m3u8'
const FALLBACK_SRC = '/_videos/v1/f0c78f536d5f21a047fb7792723a36f9d647daa1'

function AnnouncementPill({ text }: { text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: [0, -4, 0] }}
      transition={{
        opacity: { duration: 0.5, ease: 'easeOut' },
        y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
      }}
      className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[rgba(28,27,36,0.15)] py-1.5 pr-4 pl-1.5 backdrop-blur-xl"
    >
      <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FA93FA] via-[#C967E8] to-[#983AD6]">
        <motion.span
          aria-hidden="true"
          className="absolute -inset-1 rounded-full bg-gradient-to-br from-[#FA93FA] via-[#C967E8] to-[#983AD6] blur-[6px]"
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.9, 1.35, 0.9] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <Zap className="relative h-3.5 w-3.5 fill-white text-white" strokeWidth={0} />
      </span>
      <span className="text-[13px] font-medium text-white/70">{text}</span>
    </motion.div>
  )
}

export function Hero() {
  const { t } = useLanguage()
  const videoRef = useHlsVideo(HLS_SRC, FALLBACK_SRC)

  return (
    <section id="top" className="relative overflow-hidden pt-36 sm:pt-44">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_0%,black,transparent)]" />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-12%] left-1/2 h-[560px] w-[920px] -translate-x-1/2 rounded-full bg-[#983AD6]/40 blur-[140px]"
        animate={{ scale: [1, 1.35, 1], opacity: [0.45, 1, 0.45] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-[8%] left-[18%] h-[260px] w-[260px] rounded-full bg-[#FA93FA]/40 blur-[100px]"
        animate={{ x: [0, 70, 0], y: [0, 40, 0], scale: [1, 1.25, 1], opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-[14%] right-[16%] h-[220px] w-[220px] rounded-full bg-[#C967E8]/40 blur-[90px]"
        animate={{ x: [0, -60, 0], y: [0, 45, 0], scale: [1, 1.2, 1], opacity: [0.35, 0.85, 0.35] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
      />

      <Container className="relative z-20 flex flex-col items-center text-center">
        <AnnouncementPill text={t.hero.pill} />

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          className="font-display text-balance mt-8 text-[34px] leading-[1.1] font-extrabold tracking-tight sm:text-[56px] sm:leading-[1.05] md:text-[68px] lg:text-[80px]"
        >
          <span className="block text-white">{t.hero.headline1}</span>
          <span className="gradient-text block">{t.hero.headline2}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
          className="text-balance mt-6 max-w-xl text-lg text-white/80 sm:text-xl"
        >
          {t.hero.subheadline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
          className="relative mt-9"
        >
          <motion.span
            aria-hidden="true"
            className="absolute -inset-2 -z-10 rounded-full bg-gradient-to-r from-[#FA93FA] via-[#C967E8] to-[#983AD6] blur-lg"
            animate={{ opacity: [0.2, 0.95, 0.2], scale: [0.96, 1.06, 0.96] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <CtaButton href="#contact" size="lg">
            {t.hero.cta}
          </CtaButton>
        </motion.div>
      </Container>

      <div className="relative z-10 -mt-[150px] min-h-[160px] sm:min-h-[260px] lg:min-h-[380px]">
        <video
          ref={videoRef}
          className="mix-blend-screen h-auto w-full"
          muted
          loop
          playsInline
          autoPlay
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#010101] via-transparent to-[#010101]" />
      </div>
    </section>
  )
}
