import { Button } from '@/components/ui/button'
import { formatMoney } from '@/game/format'
import { useGame } from '@/game/store'
import { upgradeEffect, type UpgradeOffer } from '@/game/upgradeOffers'
import { cn } from '@/lib/utils'

interface UpgradeRowProps {
  offer: UpgradeOffer
}

export function UpgradeRow({ offer }: UpgradeRowProps) {
  const { upgrade } = offer
  const affordable = useGame((state) => state.coins >= upgrade.cost)
  const buyUpgrade = useGame((state) => state.buyUpgrade)

  return (
    <Button
      variant="ghost"
      disabled={!affordable}
      focusableWhenDisabled
      onClick={() => buyUpgrade(upgrade.id)}
      className="h-auto w-full justify-between gap-3 px-3 py-2 text-left disabled:opacity-100"
    >
      <span className="flex min-w-0 flex-col">
        <span className="truncate font-medium">{upgrade.name}</span>
        <span className="truncate text-xs font-normal text-muted-foreground">
          {upgradeEffect(offer)}
        </span>
      </span>
      <span
        className={cn(
          'shrink-0 font-mono text-sm tabular-nums',
          affordable ? 'text-foreground' : 'text-muted-foreground/60',
        )}
      >
        ₽{formatMoney(upgrade.cost)}
      </span>
    </Button>
  )
}
