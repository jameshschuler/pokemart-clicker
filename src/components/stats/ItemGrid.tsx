import { BadgeSquare } from '@/components/shared/BadgeSquare'
import { formatPercent, formatPrice } from '@/game/format'
import { itemSpriteUrl } from '@/game/items'
import { KANTO_STOCK, stockBonus } from '@/game/stocking'
import { useGame } from '@/game/store'

export function ItemGrid() {
  const stocked = new Set(useGame((state) => state.stockedItems))

  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(2.5rem,1fr))] gap-1.5">
      {KANTO_STOCK.map(({ item, cost }) => {
        const isStocked = stocked.has(item.id)

        return (
          <li key={item.id} className="flex justify-center">
            <BadgeSquare
              label={`${item.name}: ${isStocked ? 'stocked' : 'not stocked'}`}
              unlocked={isStocked}
              unlockedClassName="border-border bg-background"
              tooltip={
                <>
                  <span className="font-medium">{item.name}</span>
                  <span className="text-background/70 tabular-nums">
                    +{formatPercent(stockBonus(item))} sale value
                  </span>
                  <span>{isStocked ? 'Stocked' : formatPrice(cost)}</span>
                </>
              }
            >
              <img
                src={itemSpriteUrl(item)}
                alt=""
                width={32}
                height={32}
                className="size-8 [image-rendering:pixelated]"
              />
            </BadgeSquare>
          </li>
        )
      })}
    </ul>
  )
}
