import { ReceiptIcon } from 'lucide-react'
import { BadgeSquare } from '@/components/shared/BadgeSquare'
import { REGISTER_UPGRADE_SALE_MULTIPLIER, REGISTER_UPGRADE_SHARE } from '@/game/economy'
import { formatPercent, formatPrice } from '@/game/format'
import { locationById } from '@/game/locations'
import { useGame } from '@/game/store'
import { REGISTER_UPGRADES } from '@/game/upgrades'

const BOUGHT_COLORS =
  'border-sky-300 bg-sky-50 text-sky-600 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-400'

export function UpgradeGrid() {
  const bought = new Set(useGame((state) => state.registerUpgrades))

  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(2.5rem,1fr))] gap-1.5">
      {REGISTER_UPGRADES.map((upgrade) => {
        const owned = bought.has(upgrade.id)

        return (
          <li key={upgrade.id} className="flex justify-center">
            <BadgeSquare
              label={`${upgrade.name}: ${owned ? 'bought' : 'not bought'}`}
              unlocked={owned}
              unlockedClassName={BOUGHT_COLORS}
              tooltip={
                <>
                  <span className="font-medium">{upgrade.name}</span>
                  <span className="text-background/70">
                    ×{REGISTER_UPGRADE_SALE_MULTIPLIER} sale, +
                    {formatPercent(REGISTER_UPGRADE_SHARE)} of income per click
                  </span>
                  <span>
                    {owned
                      ? 'Bought'
                      : `${formatPrice(upgrade.cost)} · ${locationById(upgrade.location).name}`}
                  </span>
                </>
              }
            >
              <ReceiptIcon aria-hidden className="size-5" />
            </BadgeSquare>
          </li>
        )
      })}
    </ul>
  )
}
