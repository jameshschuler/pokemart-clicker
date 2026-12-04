import { describe, expect, it } from 'vitest'
import { PRODUCER_UPGRADES } from './producerUpgrades'
import { emptyProducers, initialState } from './store'
import {
  ALL_UPGRADES,
  type UpgradeOffer,
  upgradeEffect,
  upgradeOffers,
  upgradeUnlock,
  withUpgrade,
} from './upgradeOffers'
import { REGISTER_UPGRADES } from './upgrades'

const offerFor = (id: string) => ALL_UPGRADES.find((offer) => offer.upgrade.id === id)!
const ids = (offers: UpgradeOffer[]) => offers.map((offer) => offer.upgrade.id)

describe('ALL_UPGRADES', () => {
  it('has every register and producer upgrade', () => {
    expect(ALL_UPGRADES).toHaveLength(REGISTER_UPGRADES.length + PRODUCER_UPGRADES.length)
  })
})

describe('upgradeOffers', () => {
  it('offers only the first register upgrade at the start', () => {
    expect(ids(upgradeOffers(initialState()))).toEqual(['registerUpgrade1'])
  })

  it('mixes both kinds, cheapest first', () => {
    const state = {
      ...initialState(),
      martsOwned: 2,
      producers: { ...emptyProducers(), helpingHand: 10, vendingMachine: 1 },
    }

    expect(ids(upgradeOffers(state))).toEqual([
      'helpingHandUpgrade1',
      'registerUpgrade1',
      'registerUpgrade2',
      'helpingHandUpgrade2',
      'registerUpgrade3',
      'vendingMachineUpgrade1',
    ])
  })

  it('leaves out upgrades already bought', () => {
    const state = {
      ...initialState(),
      registerUpgrades: ['registerUpgrade1' as const],
      producerUpgrades: ['helpingHandUpgrade1' as const],
      producers: { ...emptyProducers(), helpingHand: 1 },
    }

    expect(upgradeOffers(state)).toEqual([])
  })
})

describe('upgradeEffect', () => {
  it.each([
    ['registerUpgrade1', '×2 sale, +5% of income per click'],
    ['employeeUpgrade1', '×2 sales from Employees'],
  ])('describes %s as "%s"', (id, expected) => {
    expect(upgradeEffect(offerFor(id))).toBe(expected)
  })
})

describe('upgradeUnlock', () => {
  it.each([
    ['registerUpgrade2', 'Viridian City'],
    ['employeeUpgrade1', 'Own 1 Employee'],
    ['employeeUpgrade3', 'Own 25 Employees'],
  ])('says %s unlocks with "%s"', (id, expected) => {
    expect(upgradeUnlock(offerFor(id))).toBe(expected)
  })
})

describe('withUpgrade', () => {
  const bought = {
    registerUpgrades: ['registerUpgrade1' as const],
    producerUpgrades: ['helpingHandUpgrade1' as const],
  }

  it.each([
    ['registerUpgrade2', { registerUpgrades: ['registerUpgrade1', 'registerUpgrade2'] }],
    ['employeeUpgrade1', { producerUpgrades: ['helpingHandUpgrade1', 'employeeUpgrade1'] }],
  ])('adds %s to its own list only', (id, expected) => {
    expect(withUpgrade(bought, offerFor(id))).toEqual(expected)
  })
})
