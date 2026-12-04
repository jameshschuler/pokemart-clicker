import { describe, expect, it } from 'vitest'
import { PRODUCERS } from './producers'
import {
  availableProducerUpgrades,
  PRODUCER_UPGRADES,
  producerMultiplier,
  producerMultipliers,
  unlockedProducerUpgrades,
} from './producerUpgrades'
import { emptyProducers } from './store'

const ids = (upgrades: { id: string }[]) => upgrades.map((upgrade) => upgrade.id)

describe('producer upgrade data', () => {
  it('has four per producer with unique ids', () => {
    expect(new Set(ids(PRODUCER_UPGRADES)).size).toBe(PRODUCERS.length * 4)
  })

  it.each([
    ['helpingHandUpgrade1', 'Helping Hand Upgrade 1', 1, 150],
    ['helpingHandUpgrade4', 'Helping Hand Upgrade 4', 50, 2_250_000],
    ['employeeUpgrade2', 'Employee Upgrade 2', 10, 1_200_000],
    ['stadiumUpgrade3', 'Stadium Upgrade 3', 25, 25e15],
  ])('%s is "%s", needs %i owned and costs %d', (id, name, goal, cost) => {
    expect(PRODUCER_UPGRADES.find((upgrade) => upgrade.id === id)).toMatchObject({
      name,
      goal,
      cost,
    })
  })

  it("costs more at each tier of a producer's upgrades", () => {
    for (const producer of PRODUCERS) {
      const costs = PRODUCER_UPGRADES.filter((upgrade) => upgrade.producer === producer.id).map(
        (upgrade) => upgrade.cost,
      )

      expect(costs).toEqual([...costs].sort((cheaper, pricier) => cheaper - pricier))
    }
  })
})

describe('unlockedProducerUpgrades', () => {
  it('has none with no producers', () => {
    expect(unlockedProducerUpgrades(emptyProducers())).toEqual([])
  })

  it.each([
    [1, ['employeeUpgrade1']],
    [9, ['employeeUpgrade1']],
    [10, ['employeeUpgrade1', 'employeeUpgrade2']],
    [50, ['employeeUpgrade1', 'employeeUpgrade2', 'employeeUpgrade3', 'employeeUpgrade4']],
  ])('with %i Employees unlocks %j', (employees, expected) => {
    expect(ids(unlockedProducerUpgrades({ ...emptyProducers(), employee: employees }))).toEqual(
      expected,
    )
  })
})

describe('availableProducerUpgrades', () => {
  it('leaves out ones already bought', () => {
    const producers = { ...emptyProducers(), employee: 10 }

    expect(ids(availableProducerUpgrades(['employeeUpgrade1'], producers))).toEqual([
      'employeeUpgrade2',
    ])
  })
})

describe('producerMultipliers', () => {
  it('is ×1 for every producer with nothing bought', () => {
    expect(Object.values(producerMultipliers([]))).toEqual(PRODUCERS.map(() => 1))
  })

  it('doubles a producer for each of its upgrades and leaves the rest alone', () => {
    const multipliers = producerMultipliers([
      'employeeUpgrade1',
      'employeeUpgrade2',
      'employeeUpgrade3',
      'factoryUpgrade1',
    ])

    expect(multipliers).toMatchObject({ employee: 8, factory: 2, helpingHand: 1 })
  })
})

describe('producerMultiplier', () => {
  it.each([
    ['employee', 4],
    ['factory', 2],
    ['helpingHand', 1],
  ] as const)('for %s is ×%i', (producerId, expected) => {
    const owned = ['employeeUpgrade1', 'employeeUpgrade2', 'factoryUpgrade1'] as const

    expect(producerMultiplier([...owned], producerId)).toBe(expected)
  })
})
