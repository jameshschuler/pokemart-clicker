import type { Achievement, AchievementTier } from '@/game/achievements'
import { formatMoney } from '@/game/format'
import { useGame } from '@/game/store'

interface BadgeProgressProps {
  achievement: Achievement
  tier: AchievementTier
}

export function BadgeProgress({ achievement, tier }: BadgeProgressProps) {
  const progress = useGame((state) => Math.min(achievement.progress(state), tier.goal))
  const unit = achievement.category === 'earnings' ? '₽' : ''

  return (
    <span className="tabular-nums">
      {unit}
      {formatMoney(progress)} / {unit}
      {formatMoney(tier.goal)}
    </span>
  )
}
