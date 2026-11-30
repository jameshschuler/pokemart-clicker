import { LEAGUE } from '@/game/league'
import { cn } from '@/lib/utils'
import { TrainerAce } from './TrainerAce'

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
            'flex items-center gap-1 rounded-md border py-0.5 pr-2 pl-1 text-xs',
            index < wins &&
              'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400',
            index === wins && 'border-foreground/30 font-medium text-foreground',
            index > wins && 'border-border text-muted-foreground',
          )}
        >
          <span aria-hidden>
            <TrainerAce
              trainer={trainer}
              className={cn('size-6', index > wins && 'opacity-50 grayscale')}
            />
          </span>
          {trainer.name}
          <span className="sr-only">
            {index < wins ? ' (beaten)' : index === wins ? ' (next)' : ''}
          </span>
        </li>
      ))}
    </ol>
  )
}
