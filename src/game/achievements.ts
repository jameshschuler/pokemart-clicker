import { type Eeveelution, EVOLUTIONS } from './eevee'
import { PRODUCERS, type Producer, type ProducerId } from './producers'
import { totalEarned } from './stats'
import type { GameState } from './store'
import { REGISTER_UPGRADES } from './upgrades'

export type AchievementId =
  | 'customersServed'
  | 'totalEarned'
  | 'allRegisterUpgrades'
  | 'league'
  | `${ProducerId}Owned`
  | 'idleHands'
  | 'eevee'
  | 'flareon'
  | 'vaporeon'
  | 'jolteon'

export type AchievementCategory =
  'register' | 'earnings' | 'upgrades' | 'producers' | 'league' | 'hidden'

export const CATEGORY_LABELS: Record<AchievementCategory, string> = {
  register: 'Register',
  earnings: 'Earnings',
  upgrades: 'Upgrades',
  producers: 'Producers',
  league: 'League',
  hidden: 'Hidden',
}

export interface AchievementTier {
  goal: number
  name: string
  description: string
}

/** One tier is a one-time achievement; more tiers are earned in order. */
export interface Achievement {
  id: AchievementId
  category: AchievementCategory
  tiers: AchievementTier[]
  progress: (state: GameState) => number
}

/** Tiers earned per achievement. */
export type EarnedAchievements = Record<AchievementId, number>

/** How many of a producer each of its achievement tiers needs. */
export const PRODUCER_GOALS = [1, 25, 50, 100, 250, 500, 1_000]

/** One name per goal in PRODUCER_GOALS. */
type TierNames = [string, string, string, string, string, string, string]

/** Tier names for owning each producer. */
const PRODUCER_TIER_NAMES: Record<ProducerId, TierNames> = {
  helpingHand: [
    'Grand Opening',
    'Extra Hands',
    'Many Hands',
    'All Hands on Deck',
    'Hands Down',
    'Hand Over Fist',
    'Thousand Hands',
  ],
  deliveryBike: [
    'First Delivery',
    'Bike Shop Regular',
    'Pedal Pushers',
    'Route 1 Rush Hour',
    'Bell Ringers',
    'Cycling Road Club',
    'Fleet of a Thousand',
  ],
  vendingMachine: [
    'Coin Slot',
    'Vending Row',
    'Rooftop Envy',
    'Thirst Quenched',
    'Exact Change Only',
    'Machine Kingdom',
    'Every Corner Covered',
  ],
  employee: [
    'First Hire',
    'Full Shift',
    'Night Crew',
    'Shelf Command',
    'Employee of the Month',
    'Stockroom Army',
    'Silph-Sized Staff',
  ],
  deliveryTruck: [
    'First Haul',
    'Loading Dock',
    'Convoy',
    'Route 3 Traffic',
    'Eighteen Wheels',
    'Mt. Moon Express',
    'Kanto Freight Line',
  ],
  medicineLab: [
    'First Batch',
    'Lab Coats',
    'Bubbling Beakers',
    'Cerulean Formula',
    'Hyper Potency',
    'Full Restore',
    'Kanto Pharmacy',
  ],
  trader: [
    'All Aboard',
    'Full Manifest',
    'Cargo Hold',
    'Harbor Master',
    'S.S. Anne Contract',
    'Seafoam Crossing',
    'Kanto Fleet',
  ],
  factory: [
    'First Pressing',
    'Assembly Line',
    'Night Shift',
    'Quality Control',
    'Three Shifts',
    'Mass Production',
    'Silph Co. Rival',
  ],
  tmPlant: [
    'First Disc',
    'Move Tutor',
    'Hyper Beam Batch',
    'Burn Rate',
    'Pressing Matters',
    'Disc Jockey',
    'Every Move in Kanto',
  ],
  berryFarm: [
    'First Harvest',
    'Berry Patch',
    'Orchard Rows',
    'Safari Fields',
    'Oran Groves',
    'Bumper Crop',
    'Kanto Breadbasket',
  ],
  regionalOffice: [
    'First Desk',
    'Corner Office',
    'Board Meeting',
    'Card Key',
    'Middle Management',
    'Top Floor',
    'Master Ball',
  ],
  researchLab: [
    'First Prototype',
    'Lab Notebook',
    'Peer Review',
    'Helix Fossil',
    'Dome Fossil',
    'Old Amber',
    'Mansion Journals',
  ],
  stadium: [
    'Opening Match',
    'Packed Stands',
    'Eight Badges',
    'Victory Road',
    'Standing Room Only',
    'Elite Four',
    'Hall of Fame',
  ],
}

function producerOwned(producer: Producer): Achievement {
  const names = PRODUCER_TIER_NAMES[producer.id]

  return {
    id: `${producer.id}Owned`,
    category: 'producers',
    tiers: PRODUCER_GOALS.map((goal, index) => ({
      goal,
      name: names[index],
      description:
        goal === 1
          ? `Buy your first ${producer.name}.`
          : `Own ${goal.toLocaleString('en-US')} ${producer.plural}.`,
    })),
    progress: (state) => state.producers[producer.id],
  }
}

function evolved(form: Eeveelution, name: string): Achievement {
  return {
    id: form,
    category: 'hidden',
    tiers: [{ goal: 1, name, description: `Evolve Eevee into ${name}.` }],
    progress: (state) => (state.eevee === form ? 1 : 0),
  }
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'customersServed',
    category: 'register',
    tiers: [
      {
        goal: 100,
        name: 'Open for Business',
        description: 'Serve 100 customers.',
      },
      {
        goal: 1_000,
        name: 'Regular Rush',
        description: 'Serve 1,000 customers.',
      },
      {
        goal: 10_000,
        name: 'Queue Out the Door',
        description: 'Serve 10,000 customers.',
      },
    ],
    progress: (state) => state.stats.clicks,
  },
  {
    id: 'totalEarned',
    category: 'earnings',
    tiers: [
      {
        goal: 1_000,
        name: 'Pocket Money',
        description: 'Earn ₽1,000 in total.',
      },
      { goal: 1e6, name: 'Millionaire', description: 'Earn ₽1 million in total.' },
      {
        goal: 100e6,
        name: 'Silph Shareholder',
        description: 'Earn ₽100 million in total.',
      },
    ],
    progress: (state) => totalEarned(state.stats),
  },
  {
    id: 'allRegisterUpgrades',
    category: 'upgrades',
    tiers: [
      {
        goal: REGISTER_UPGRADES.length,
        name: 'Self-Service',
        description: 'Buy every register upgrade.',
      },
    ],
    progress: (state) => state.registerUpgrades.length,
  },
  ...PRODUCERS.map(producerOwned),
  {
    id: 'league',
    category: 'league',
    tiers: [
      { goal: 1, name: 'Ice Breaker', description: 'Beat Lorelei of the Elite Four.' },
      { goal: 2, name: 'Fighting Spirit', description: 'Beat Bruno of the Elite Four.' },
      { goal: 3, name: 'Ghost Story', description: 'Beat Agatha of the Elite Four.' },
      { goal: 4, name: 'Dragon Tamer', description: 'Beat Lance of the Elite Four.' },
      { goal: 5, name: 'Kanto Champion', description: 'Beat your rival, the Champion.' },
    ],
    progress: (state) => state.leagueWins,
  },
  {
    id: 'idleHands',
    category: 'hidden',
    tiers: [
      {
        goal: 1e6,
        name: 'Idle Hands',
        description: 'Earn ₽1 million while you were away.',
      },
    ],
    progress: (state) => state.stats.awayEarnings,
  },
  {
    id: 'eevee',
    category: 'hidden',
    tiers: [
      {
        goal: 1,
        name: 'Back Door of the Mansion',
        description: 'Find the Eevee in Celadon Mansion.',
      },
    ],
    progress: (state) => (state.eevee ? 1 : 0),
  },
  ...EVOLUTIONS.map((evolution) => evolved(evolution.form, evolution.name)),
]

export const TOTAL_ACHIEVEMENT_TIERS = ACHIEVEMENTS.reduce(
  (sum, achievement) => sum + achievement.tiers.length,
  0,
)

export function emptyAchievements(): EarnedAchievements {
  return Object.fromEntries(
    ACHIEVEMENTS.map((achievement) => [achievement.id, 0]),
  ) as EarnedAchievements
}

export function tiersReached(achievement: Achievement, progress: number): number {
  return achievement.tiers.filter((tier) => progress >= tier.goal).length
}

export function isComplete(achievement: Achievement, earned: EarnedAchievements): boolean {
  return earned[achievement.id] === achievement.tiers.length
}

/** Achievements still to finish first, completed ones last, each group in catalog order. */
export function completedLast(earned: EarnedAchievements): Achievement[] {
  return ACHIEVEMENTS.toSorted(
    (left, right) => Number(isComplete(left, earned)) - Number(isComplete(right, earned)),
  )
}

/** Earned tiers never go down. Returns `earned` unchanged when nothing new was reached. */
export function checkAchievements(state: GameState): EarnedAchievements {
  const { achievements: earned } = state
  let next = earned

  for (const achievement of ACHIEVEMENTS) {
    const reached = tiersReached(achievement, achievement.progress(state))
    if (reached > next[achievement.id]) {
      next = { ...next, [achievement.id]: reached }
    }
  }

  return next
}
