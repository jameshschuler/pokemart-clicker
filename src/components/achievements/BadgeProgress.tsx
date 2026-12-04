import { type Achievement, type AchievementTier, formatProgress } from '@/game/achievements'
import { useGame } from '@/game/store'

interface BadgeProgressProps {
  achievement: Achievement
  tier: AchievementTier
}

export function BadgeProgress({ achievement, tier }: BadgeProgressProps) {
  const progress = useGame((state) => Math.min(achievement.progress(state), tier.goal))

  return (
    <span className="tabular-nums">
      {formatProgress(achievement, progress)} / {formatProgress(achievement, tier.goal)}
    </span>
  )
}
