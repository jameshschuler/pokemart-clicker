import { formatMoney, formatRate } from '@/game/format'
import { RequirementLine } from './RequirementLine'

interface RequirementsProps {
  id: string
  requiredIncome: number
  hasIncome: boolean
  cost: number
  hasCoins: boolean
  /** What paying the cost does, as in "₽20.000 trillion to challenge". */
  action: string
}

export function Requirements({
  id,
  requiredIncome,
  hasIncome,
  cost,
  hasCoins,
  action,
}: RequirementsProps) {
  return (
    <div className="flex shrink-0 flex-col gap-1 text-xs tabular-nums">
      <p id={id} className="font-medium text-muted-foreground">
        Requirements
      </p>
      <ul aria-labelledby={id} className="flex flex-col gap-1">
        <RequirementLine met={hasIncome}>Income ₽{formatRate(requiredIncome)}/s</RequirementLine>
        <RequirementLine met={hasCoins}>
          ₽{formatMoney(cost)} to {action}
        </RequirementLine>
      </ul>
    </div>
  )
}
