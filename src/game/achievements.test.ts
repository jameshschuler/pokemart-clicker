import { describe, expect, it } from 'vitest'
import {
  ACHIEVEMENTS,
  checkAchievements,
  formatProgress,
  PRODUCER_GOALS,
  tiersReached,
  TOTAL_ACHIEVEMENT_TIERS,
} from './achievements'
import { producerById, PRODUCERS } from './producers'
import { PRODUCER_UPGRADES } from './producerUpgrades'
import { KANTO_STOCK } from './stocking'
import { emptyProducers, initialState } from './store'
import { REGISTER_UPGRADES } from './upgrades'

const CUSTOMERS = ACHIEVEMENTS.find((achievement) => achievement.id === 'customersServed')!

describe('achievement data', () => {
  it('has unique ids', () => {
    const ids = new Set(ACHIEVEMENTS.map((achievement) => achievement.id))

    expect(ids.size).toBe(ACHIEVEMENTS.length)
  })

  it('orders every tier by rising goal', () => {
    for (const achievement of ACHIEVEMENTS) {
      const goals = achievement.tiers.map((tier) => tier.goal)

      expect(goals).toEqual([...goals].sort((lower, higher) => lower - higher))
    }
  })

  it('counts every tier in the total', () => {
    expect(TOTAL_ACHIEVEMENT_TIERS).toBe(122)
  })
})

describe('tiersReached', () => {
  it.each([
    [0, 0],
    [99, 0],
    [100, 1],
    [9_999, 2],
    [10_000, 3],
    [1e9, 3],
  ])('at %i customers is %i tiers', (progress, expected) => {
    expect(tiersReached(CUSTOMERS, progress)).toBe(expected)
  })
})

describe('checkAchievements', () => {
  it('returns the same object when nothing new is earned', () => {
    const state = initialState()

    expect(checkAchievements(state)).toBe(state.achievements)
  })

  it('earns tiered and one-time achievements from game state', () => {
    const base = initialState()
    const state = {
      ...base,
      producers: { ...emptyProducers(), helpingHand: 1 },
      stats: { ...base.stats, clicks: 1_500 },
    }

    expect(checkAchievements(state)).toMatchObject({
      customersServed: 2,
      helpingHandOwned: 1,
      totalEarned: 0,
    })
  })

  it('never takes back an earned tier', () => {
    const base = initialState()
    const state = {
      ...base,
      achievements: { ...base.achievements, customersServed: 3 },
    }

    expect(checkAchievements(state).customersServed).toBe(3)
  })
})

describe('producer achievements', () => {
  it.each([
    [0, 0],
    [1, 1],
    [24, 1],
    [25, 2],
    [100, 4],
    [249, 4],
    [250, 5],
    [999, 6],
    [1_000, 7],
  ])('with %i owned is %i tiers', (owned, expected) => {
    const base = initialState()
    const producers = { ...emptyProducers(), deliveryBike: owned }

    expect(checkAchievements({ ...base, producers }).deliveryBikeOwned).toBe(expected)
  })

  it('has one for every producer, with a name for every goal', () => {
    for (const producer of PRODUCERS) {
      const achievement = ACHIEVEMENTS.find((candidate) => candidate.id === `${producer.id}Owned`)

      expect(achievement?.tiers.map((tier) => tier.goal)).toEqual(PRODUCER_GOALS)
      expect(achievement?.tiers.every((tier) => tier.name.length > 0)).toBe(true)
    }
  })

  it.each([
    [0, 'Buy your first Employee.'],
    [4, 'Own 250 Employees.'],
    [6, 'Own 1,000 Employees.'],
  ])('describes tier %i as "%s"', (tier, expected) => {
    const clerk = ACHIEVEMENTS.find((achievement) => achievement.id === 'employeeOwned')

    expect(clerk?.tiers[tier].description).toBe(expected)
  })
})

describe('Idle Hands', () => {
  it.each([
    [999_999, 0],
    [1e6, 1],
  ])('with ₽%d earned while away is %i', (awayEarnings, expected) => {
    const base = initialState()

    expect(checkAchievements({ ...base, stats: { ...base.stats, awayEarnings } }).idleHands).toBe(
      expected,
    )
  })
})

describe('Income achievements', () => {
  it.each([
    [0, 0],
    [9, 0],
    [10, 1],
    [999_999_999, 4],
    [1e12, 7],
  ])('at ₽%d a second is %i tiers', (income, expected) => {
    const deliveryBike = income / producerById('deliveryBike').salesPerSecond
    const producers = { ...emptyProducers(), deliveryBike }

    expect(checkAchievements({ ...initialState(), producers }).income).toBe(expected)
  })
})

describe('Stocking achievements', () => {
  it.each([
    [4, 0],
    [5, 1],
    [25, 3],
    [43, 3],
    [44, 4],
  ])('with %i items stocked is %i tiers', (count, expected) => {
    const stockedItems = KANTO_STOCK.slice(0, count).map((offer) => offer.item.id)

    expect(checkAchievements({ ...initialState(), stockedItems }).itemsStocked).toBe(expected)
  })

  it('counts only Kanto items toward stocking every Kanto item', () => {
    const kanto = KANTO_STOCK.slice(0, 43).map((offer) => offer.item.id)
    const stockedItems = [...kanto, 'potion' as const]

    expect(checkAchievements({ ...initialState(), stockedItems }).itemsStocked).toBe(3)
  })
})

describe('formatProgress', () => {
  const byId = (id: string) => ACHIEVEMENTS.find((achievement) => achievement.id === id)!

  it.each([
    ['customersServed', 1_500, '1,500'],
    ['totalEarned', 1_500, '₽1,500'],
    ['income', 2e6, '₽2.000 million/s'],
  ])('shows %s progress of %d as %s', (id, amount, expected) => {
    expect(formatProgress(byId(id), amount)).toBe(expected)
  })
})

describe('Upgrades bought', () => {
  it.each([
    [0, 9, 0],
    [6, 4, 1],
    [17, 7, 1],
    [17, 8, 2],
    [17, 33, 3],
  ])('with %i register and %i producer upgrades is %i tiers', (register, producer, expected) => {
    const state = {
      ...initialState(),
      registerUpgrades: REGISTER_UPGRADES.map((upgrade) => upgrade.id).slice(0, register),
      producerUpgrades: PRODUCER_UPGRADES.map((upgrade) => upgrade.id).slice(0, producer),
    }

    expect(checkAchievements(state).upgradesBought).toBe(expected)
  })
})
