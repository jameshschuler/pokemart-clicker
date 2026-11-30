import type { LeagueTrainer } from '@/game/league'
import { pokemonSpriteUrl } from '@/game/sprites'
import { cn } from '@/lib/utils'

interface TrainerAceProps {
  trainer: LeagueTrainer
  className?: string
}

export function TrainerAce({ trainer, className }: TrainerAceProps) {
  return (
    <img
      src={pokemonSpriteUrl(trainer.ace.dexNumber)}
      alt={`${trainer.name}'s ${trainer.ace.name}`}
      className={cn('shrink-0 [image-rendering:pixelated]', className)}
    />
  )
}
