import type { ReactNode } from 'react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

interface BadgeSquareProps {
  label: string
  /** Colors for an unlocked square; locked squares are faint grey with a "?". */
  unlockedClassName?: string
  unlocked: boolean
  children: ReactNode
  tooltip: ReactNode
}

export function BadgeSquare({
  label,
  unlockedClassName,
  unlocked,
  children,
  tooltip,
}: BadgeSquareProps) {
  return (
    <Tooltip>
      <TooltipTrigger
        aria-label={label}
        className={cn(
          'flex size-10 items-center justify-center rounded-md border text-lg font-semibold outline-none focus-visible:ring-1 focus-visible:ring-ring',
          unlocked ? unlockedClassName : 'border-border bg-muted/30 text-muted-foreground/40',
        )}
      >
        {unlocked ? children : '?'}
      </TooltipTrigger>
      <TooltipContent className="flex max-w-64 flex-col gap-0.5">{tooltip}</TooltipContent>
    </Tooltip>
  )
}
