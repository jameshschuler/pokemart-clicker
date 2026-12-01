import type { LeagueTrainer } from '@/game/league'
import { pokemonSpriteUrl } from '@/game/sprites'
import { cn } from '@/lib/utils'

interface TrainerAceProps {
  trainer: LeagueTrainer
  className?: string
}

export function TrainerAce({ trainer, className }: TrainerAceProps) {
  return (
    <span className="flex shrink-0">
      {trainer.aces.map((ace) => (
        <img
          key={ace.dexNumber}
          src={pokemonSpriteUrl(ace.dexNumber)}
          alt={`${trainer.name}'s ${ace.name}`}
          className={cn('shrink-0 [image-rendering:pixelated]', className)}
        />
      ))}
    </span>
  )
}
