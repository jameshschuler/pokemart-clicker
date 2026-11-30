import { LEAGUE } from '@/game/league'
import { cn } from '@/lib/utils'

interface LeagueProgressProps {
  wins: number
}

export function LeagueProgress({ wins }: LeagueProgressProps) {
  return (
    <ol
      aria-label={`${wins} of ${LEAGUE.length} League battles won`}
      className="flex flex-wrap gap-1.5"
    >
      {LEAGUE.map((trainer, index) => (
        <li
          key={trainer.id}
          className={cn(
            'rounded-md border px-2 py-0.5 text-xs',
            index < wins &&
              'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400',
            index === wins && 'border-foreground/30 font-medium text-foreground',
            index > wins && 'border-border text-muted-foreground',
          )}
        >
          {trainer.name}
          <span className="sr-only">
            {index < wins ? ' (beaten)' : index === wins ? ' (next)' : ''}
          </span>
        </li>
      ))}
    </ol>
  )
}
