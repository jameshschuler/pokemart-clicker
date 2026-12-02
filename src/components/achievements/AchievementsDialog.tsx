import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { ACHIEVEMENTS, TOTAL_ACHIEVEMENT_TIERS } from '@/game/achievements'
import { ACHIEVEMENT_BONUS, achievementTiers } from '@/game/economy'
import { formatPercent } from '@/game/format'
import { useGame } from '@/game/store'
import { AchievementBadge } from './AchievementBadge'

export function AchievementsDialog() {
  const earned = useGame((state) => achievementTiers(state.achievements))

  return (
    <Dialog>
      <DialogTrigger render={<Button size="xs" variant="ghost" />}>
        Achievements · {earned}/{TOTAL_ACHIEVEMENT_TIERS}
      </DialogTrigger>
      <DialogContent className="flex max-h-[90svh] flex-col gap-4 p-6 sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Achievements</DialogTitle>
          <DialogDescription className="tabular-nums">
            {earned} of {TOTAL_ACHIEVEMENT_TIERS} earned · +{formatPercent(ACHIEVEMENT_BONUS)} all
            sales each, +{formatPercent(earned * ACHIEVEMENT_BONUS)} now
          </DialogDescription>
        </DialogHeader>
        <ul className="grid min-h-0 grid-cols-[repeat(auto-fill,minmax(2.5rem,1fr))] gap-1.5 overflow-y-auto p-0.5">
          {ACHIEVEMENTS.flatMap((achievement) =>
            achievement.tiers.map((tier, tierIndex) => (
              <li key={`${achievement.id}-${tier.goal}`} className="flex justify-center">
                <AchievementBadge achievement={achievement} tierIndex={tierIndex} />
              </li>
            )),
          )}
        </ul>
      </DialogContent>
    </Dialog>
  )
}
