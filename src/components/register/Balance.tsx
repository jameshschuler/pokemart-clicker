import { useState } from 'react'
import { incomePerSecond } from '@/game/economy'
import { formatMoney, formatRate, formatWholeMoney } from '@/game/format'
import { useGame } from '@/game/store'
import { MartName } from './MartName'

export function Balance() {
  const coins = useGame((state) => state.coins)
  const perSecond = useGame((state) => incomePerSecond(state))
  const [showWhole, setShowWhole] = useState(false)

  return (
    <div className="min-w-0">
      <MartName />
      <button
        type="button"
        aria-pressed={showWhole}
        title={showWhole ? 'Show short amount' : 'Show full amount'}
        onClick={() => setShowWhole((whole) => !whole)}
        className="block max-w-full rounded-md text-left font-mono text-3xl font-semibold tabular-nums outline-none focus-visible:ring-1 focus-visible:ring-ring"
      >
        ₽{showWhole ? formatWholeMoney(coins) : formatMoney(coins, 'long')}
      </button>
      <p className="text-sm text-muted-foreground tabular-nums">
        ₽{formatRate(perSecond, 'long')} per second
      </p>
    </div>
  )
}
