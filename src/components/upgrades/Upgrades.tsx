import { useShallow } from 'zustand/react/shallow'
import { SectionCard } from '@/components/shared/SectionCard'
import { useGame } from '@/game/store'
import { ALL_UPGRADES, upgradeOffers, upgradesOwned } from '@/game/upgradeOffers'
import { UpgradeRow } from './UpgradeRow'

export function Upgrades() {
  const state = useGame(
    useShallow((game) => ({
      registerUpgrades: game.registerUpgrades,
      producerUpgrades: game.producerUpgrades,
      martsOwned: game.martsOwned,
      producers: game.producers,
    })),
  )
  const offers = upgradeOffers(state)

  return (
    <SectionCard
      title="Upgrades"
      flush
      action={
        <span className="text-xs text-muted-foreground">
          {upgradesOwned(state)}/{ALL_UPGRADES.length} owned
        </span>
      }
    >
      {offers.length > 0 && (
        <ul className="flex flex-col gap-1">
          {offers.map((offer) => (
            <li key={offer.upgrade.id}>
              <UpgradeRow offer={offer} />
            </li>
          ))}
        </ul>
      )}

      {offers.length === 0 && (
        <p className="px-(--card-spacing) text-xs text-muted-foreground">
          No upgrades available right now.
        </p>
      )}
    </SectionCard>
  )
}
