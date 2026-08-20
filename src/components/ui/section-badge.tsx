import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

export function SectionBadge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-white/10 bg-[rgba(28,27,36,0.5)] px-4 py-1.5',
        'text-xs font-semibold uppercase tracking-[0.14em] text-transparent',
        'bg-clip-text bg-gradient-to-r from-[#FA93FA] via-[#C967E8] to-[#983AD6]',
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-[#FA93FA] to-[#983AD6]" />
      {children}
    </span>
  )
}
