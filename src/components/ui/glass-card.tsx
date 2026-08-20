import { cn } from '@/lib/utils'
import type { HTMLAttributes } from 'react'

export function GlassCard({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'relative rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl',
        'shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset]',
        className,
      )}
      {...props}
    />
  )
}
