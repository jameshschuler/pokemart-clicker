import { PRODUCER_ART } from '@/components/producers/producer-icons'
import { BadgeSquare } from '@/components/shared/BadgeSquare'
import type { Achievement, GeneralAchievementId } from '@/game/achievements'
import { useGame } from '@/game/store'
import { GENERAL_ICONS } from './achievement-icons'
import { BadgeProgress } from './BadgeProgress'
import { TIER_COLORS } from './tier-colors'

interface AchievementBadgeProps {
  achievement: Achievement
  tierIndex: number
}

export function AchievementBadge({ achievement, tierIndex }: AchievementBadgeProps) {
  const earnedTiers = useGame((state) => state.achievements[achievement.id])
  const tier = achievement.tiers[tierIndex]
  const earned = tierIndex < earnedTiers
  const next = tierIndex === earnedTiers
  const secret = achievement.category === 'hidden' && !earned
  const name = secret ? '???' : tier.name
  const status = earned ? 'earned' : next ? 'in progress' : 'locked'
  const Icon = achievement.producer
    ? PRODUCER_ART[achievement.producer].icon
    : GENERAL_ICONS[achievement.id as GeneralAchievementId]

  return (
    <BadgeSquare
      label={`${name}: ${status}`}
      unlocked={earned}
      unlockedClassName={TIER_COLORS[tierIndex]}
      tooltip={
        <>
          <span className="font-medium">{name}</span>
          <span className="text-background/70">
            {secret ? 'Keep playing to find this one.' : tier.description}
          </span>
          {earned && <span>Earned</span>}
          {next && !secret && <BadgeProgress achievement={achievement} tier={tier} />}
        </>
      }
    >
      <Icon aria-hidden className="size-5" />
    </BadgeSquare>
  )
}
