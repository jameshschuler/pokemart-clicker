import { useShallow } from 'zustand/react/shallow'
import { franchiseProgress } from '@/game/progress'
import { useGame } from '@/game/store'

export function FranchiseProgress() {
  const state = useGame(
    useShallow((game) => ({
      martsOwned: game.martsOwned,
      producers: game.producers,
      stockedItems: game.stockedItems,
      registerUpgrades: game.registerUpgrades,
      producerUpgrades: game.producerUpgrades,
      leagueWins: game.leagueWins,
      achievements: game.achievements,
    })),
  )

  return (
    <dl className="flex flex-col gap-1.5 text-sm tabular-nums">
      {franchiseProgress(state).map((stat) => (
        <div key={stat.label} className="flex justify-between gap-3">
          <dt className="min-w-0 truncate text-muted-foreground">{stat.label}</dt>
          <dd className="shrink-0">
            {stat.value.toLocaleString('en-US')}
            {stat.total !== undefined && (
              <span className="text-muted-foreground"> / {stat.total.toLocaleString('en-US')}</span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}
