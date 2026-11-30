import type { StockGroup } from '@/game/stocking'
import { StockedItem } from './StockedItem'

interface StockedGroupsProps {
  groups: StockGroup[]
  count: number
}

export function StockedGroups({ groups, count }: StockedGroupsProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <h3 className="px-2 text-xs font-medium text-muted-foreground">Stocked · {count}</h3>
      <dl className="flex flex-col gap-1 px-2">
        {groups.map((group) => (
          <div key={group.label} className="flex flex-wrap items-center gap-x-3">
            <dt className="w-32 shrink-0 truncate text-xs text-muted-foreground">{group.label}</dt>
            <dd className="flex min-w-0 flex-1 flex-wrap gap-1">
              {group.offers.map((offer) => (
                <StockedItem key={offer.item.id} item={offer.item} />
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
