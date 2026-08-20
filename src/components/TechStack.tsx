import { InfiniteSlider } from '@/components/ui/infinite-slider'
import { Container } from '@/components/ui/container'
import { useLanguage } from '@/i18n/LanguageContext'
import { Bot, Boxes, GitBranch, Globe, MessageSquare, Sparkles, Workflow, Zap } from 'lucide-react'
import type { ComponentType } from 'react'

type Tool = { name: string; Icon: ComponentType<{ className?: string; strokeWidth?: number }> }

const TOOLS: Tool[] = [
  { name: 'n8n', Icon: Workflow },
  { name: 'OpenAI', Icon: Sparkles },
  { name: 'Anthropic Claude', Icon: Bot },
  { name: 'Google Workspace', Icon: Globe },
  { name: 'Slack', Icon: MessageSquare },
  { name: 'Zapier / Make', Icon: Zap },
  { name: 'GitHub', Icon: GitBranch },
  { name: 'CRM & API', Icon: Boxes },
]

function ToolChip({ name, Icon }: Tool) {
  return (
    <div className="flex shrink-0 items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3">
      <Icon className="h-4 w-4 text-white/60" strokeWidth={1.75} />
      <span className="text-sm font-semibold tracking-wide whitespace-nowrap text-white/80">{name}</span>
    </div>
  )
}

export function TechStack() {
  const { t } = useLanguage()

  return (
    <section className="relative z-20 border-t border-white/5 bg-black/20 backdrop-blur-sm">
      <Container className="flex flex-col items-center gap-6 py-8 lg:flex-row lg:gap-10 lg:py-7">
        <div className="flex items-center gap-6 lg:shrink-0">
          <p className="text-center text-sm font-medium text-white/50 lg:text-left">{t.techStack.label}</p>
          <div className="hidden h-9 w-px bg-white/10 lg:block" />
        </div>

        <div className="relative w-full overflow-hidden">
          <InfiniteSlider gap={16} duration={32} durationOnHover={70} className="w-full">
            {TOOLS.map((tool) => (
              <ToolChip key={tool.name} {...tool} />
            ))}
          </InfiniteSlider>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#010101] to-transparent sm:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#010101] to-transparent sm:w-24" />
        </div>
      </Container>
    </section>
  )
}
