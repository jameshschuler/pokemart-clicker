import {
  CircleArrowUpIcon,
  CircleDollarSignIcon,
  CloudMoonIcon,
  FlameIcon,
  GaugeIcon,
  type LucideIcon,
  PackageIcon,
  PawPrintIcon,
  ReceiptIcon,
  TrophyIcon,
  UsersIcon,
  WavesIcon,
  ZapIcon,
} from 'lucide-react'
import type { GeneralAchievementId } from '@/game/achievements'

/** Icons for achievements that aren't about one producer; those use the producer's own icon. */
export const GENERAL_ICONS: Record<GeneralAchievementId, LucideIcon> = {
  customersServed: UsersIcon,
  totalEarned: CircleDollarSignIcon,
  income: GaugeIcon,
  itemsStocked: PackageIcon,
  allRegisterUpgrades: ReceiptIcon,
  upgradesBought: CircleArrowUpIcon,
  league: TrophyIcon,
  idleHands: CloudMoonIcon,
  eevee: PawPrintIcon,
  flareon: FlameIcon,
  vaporeon: WavesIcon,
  jolteon: ZapIcon,
}
