import { useShallow } from 'zustand/react/shallow'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { challengeRequirements, LEAGUE_WIN_BONUS } from '@/game/economy'
import { formatPercent } from '@/game/format'
import { LEAGUE, leagueStarted } from '@/game/league'
import { useGame } from '@/game/store'
import { LeagueProgress } from './LeagueProgress'
import { Requirements } from './Requirements'
import { TrainerAce } from './TrainerAce'

export function LeagueChallenge() {
  const { started, wins, trainer, hasCoins, hasIncome, ready } = useGame(
    useShallow((state) => {
      const requirements = challengeRequirements(state, state.coins)

      return {
        started: leagueStarted(state.martsOwned),
        wins: state.leagueWins,
        trainer: requirements?.trainer,
        hasCoins: requirements?.hasCoins ?? false,
        hasIncome: requirements?.hasIncome ?? false,
        ready: requirements?.ready ?? false,
      }
    }),
  )
  const challengeTrainer = useGame((state) => state.challengeTrainer)

  if (!started) {
    return null
  }

  return (
    <Card size="sm" className="rounded-lg bg-muted/30">
      <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
        <div className="flex min-w-0 flex-col gap-2 sm:flex-1">
          <div className="flex min-w-0 items-center gap-3">
            {trainer && <TrainerAce trainer={trainer} className="-my-2 size-16" />}
            <div className="min-w-0">
              <h2 className="truncate text-sm font-medium">
                {trainer ? `Pokémon League: ${trainer.name}` : 'Kanto Champion'}
              </h2>
              <p className="truncate text-xs text-muted-foreground">
                {trainer
                  ? `${trainer.title} · +${formatPercent(LEAGUE_WIN_BONUS)} all sales per win`
                  : `Every League battle won · +${formatPercent(LEAGUE_WIN_BONUS * LEAGUE.length)} all sales`}
              </p>
            </div>
          </div>
          <LeagueProgress wins={wins} />
        </div>

        {trainer && (
          <div className="flex items-end justify-between gap-3 sm:contents">
            <Requirements
              id="challenge-requirements"
              requiredIncome={trainer.requiredIncome}
              hasIncome={hasIncome}
              cost={trainer.challengeCost}
              hasCoins={hasCoins}
              action="challenge"
            />
            <Button size="sm" disabled={!ready} onClick={challengeTrainer} className="shrink-0">
              Challenge<span className="sr-only">: {trainer.name}</span>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
