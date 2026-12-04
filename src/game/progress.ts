import { TOTAL_ACHIEVEMENT_TIERS } from './achievements'
import { achievementTiers } from './economy'
import { LEAGUE } from './league'
import { PLAYABLE_LOCATIONS } from './locations'
import { KANTO_STOCK } from './stocking'
import type { GameState } from './store'
import { ALL_UPGRADES, upgradesOwned } from './upgradeOffers'

export type FranchiseState = Pick<
  GameState,
  | 'martsOwned'
  | 'producers'
  | 'stockedItems'
  | 'registerUpgrades'
  | 'producerUpgrades'
  | 'leagueWins'
  | 'achievements'
>

export interface ProgressStat {
  label: string
  value: number
  /** Out of how many, when there's a limit. */
  total?: number
}

/** How far the franchise has grown, for the stats dialog. */
export function franchiseProgress(state: FranchiseState): ProgressStat[] {
  const producersOwned = Object.values(state.producers).reduce((sum, owned) => sum + owned, 0)

  return [
    { label: 'Locations open', value: state.martsOwned, total: PLAYABLE_LOCATIONS },
    { label: 'Producers owned', value: producersOwned },
    { label: 'Items stocked', value: state.stockedItems.length, total: KANTO_STOCK.length },
    { label: 'Upgrades', value: upgradesOwned(state), total: ALL_UPGRADES.length },
    { label: 'League battles won', value: state.leagueWins, total: LEAGUE.length },
    {
      label: 'Achievements',
      value: achievementTiers(state.achievements),
      total: TOTAL_ACHIEVEMENT_TIERS,
    },
  ]
}
