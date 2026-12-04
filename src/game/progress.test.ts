import { describe, expect, it } from 'vitest'
import { franchiseProgress } from './progress'
import { emptyProducers, initialState } from './store'

describe('franchiseProgress', () => {
  it('starts with one location and nothing else', () => {
    expect(franchiseProgress(initialState())).toEqual([
      { label: 'Locations open', value: 1, total: 11 },
      { label: 'Producers owned', value: 0 },
      { label: 'Items stocked', value: 0, total: 44 },
      { label: 'Upgrades', value: 0, total: 69 },
      { label: 'League battles won', value: 0, total: 5 },
      { label: 'Achievements', value: 0, total: 122 },
    ])
  })

  it('counts every producer owned and every item stocked', () => {
    const state = {
      ...initialState(),
      producers: { ...emptyProducers(), helpingHand: 12, employee: 3 },
      stockedItems: ['antidote' as const, 'pokeBall' as const],
    }
    const values = Object.fromEntries(
      franchiseProgress(state).map((stat) => [stat.label, stat.value]),
    )

    expect(values).toMatchObject({ 'Producers owned': 15, 'Items stocked': 2 })
  })

  it('counts register and producer upgrades together', () => {
    const state = {
      ...initialState(),
      registerUpgrades: ['registerUpgrade1' as const],
      producerUpgrades: ['helpingHandUpgrade1' as const, 'employeeUpgrade1' as const],
    }
    const upgrades = franchiseProgress(state).find((stat) => stat.label === 'Upgrades')

    expect(upgrades?.value).toBe(3)
  })
})
