import { ReceiptIcon } from 'lucide-react'
import { useShallow } from 'zustand/react/shallow'
import { PRODUCER_ART } from '@/components/producers/producer-icons'
import { BadgeSquare } from '@/components/shared/BadgeSquare'
import { formatPrice } from '@/game/format'
import { useGame } from '@/game/store'
import { ALL_UPGRADES, upgradeEffect, upgradeUnlock } from '@/game/upgradeOffers'

const BOUGHT_COLORS =
  'border-sky-300 bg-sky-50 text-sky-600 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-400'

export function UpgradeGrid() {
  const bought = new Set<string>(
    useGame(useShallow((state) => [...state.registerUpgrades, ...state.producerUpgrades])),
  )

  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(2.5rem,1fr))] gap-1.5">
      {ALL_UPGRADES.map((offer) => {
        const { upgrade } = offer
        const owned = bought.has(upgrade.id)
        const Icon =
          offer.kind === 'register' ? ReceiptIcon : PRODUCER_ART[offer.upgrade.producer].icon

        return (
          <li key={upgrade.id} className="flex justify-center">
            <BadgeSquare
              label={`${upgrade.name}: ${owned ? 'bought' : 'not bought'}`}
              unlocked={owned}
              unlockedClassName={BOUGHT_COLORS}
              tooltip={
                <>
                  <span className="font-medium">{upgrade.name}</span>
                  <span className="text-background/70">{upgradeEffect(offer)}</span>
                  <span>
                    {owned ? 'Bought' : `${formatPrice(upgrade.cost)} · ${upgradeUnlock(offer)}`}
                  </span>
                </>
              }
            >
              <Icon aria-hidden className="size-5" />
            </BadgeSquare>
          </li>
        )
      })}
    </ul>
  )
}
