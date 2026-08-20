import { cn } from '@/lib/utils'
import { ArrowUpRight } from 'lucide-react'
import type { AnchorHTMLAttributes, ReactNode } from 'react'

type CtaButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode
  size?: 'md' | 'lg'
}

export function CtaButton({ children, className, size = 'md', ...props }: CtaButtonProps) {
  const iconSize = size === 'lg' ? 'h-9 w-9 sm:h-10 sm:w-10' : 'h-9 w-9'
  const pad = size === 'lg' ? 'py-1.5 pl-5 pr-1.5 sm:py-2 sm:pl-7 sm:pr-2' : 'py-1.5 pl-5 pr-1.5'
  const text = size === 'lg' ? 'text-[13px] sm:text-base' : 'text-sm'

  return (
    <span
      className={cn(
        'inline-flex rounded-full border border-white/15 bg-[rgba(28,27,36,0.15)] p-1.5 backdrop-blur-xl',
        'shadow-[0_1px_0_0_rgba(255,255,255,0.08)_inset]',
        className,
      )}
    >
      <a
        className={cn(
          'group inline-flex items-center gap-2.5 rounded-full bg-white font-semibold text-black transition-colors hover:bg-white/90 sm:gap-3',
          pad,
          text,
        )}
        {...props}
      >
        <span className="whitespace-nowrap">{children}</span>
        <span
          className={cn(
            'flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FA93FA] via-[#C967E8] to-[#983AD6]',
            iconSize,
          )}
        >
          <ArrowUpRight
            className="h-4 w-4 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2.5}
          />
        </span>
      </a>
    </span>
  )
}
