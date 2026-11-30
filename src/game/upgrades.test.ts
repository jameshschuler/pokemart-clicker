import { describe, expect, it } from 'vitest'
import { LOCATIONS, locationById } from './locations'
import { availableRegisterUpgrades, REGISTER_UPGRADES } from './upgrades'

describe('register upgrades', () => {
  it('costs more each step', () => {
    for (let index = 1; index < REGISTER_UPGRADES.length; index++) {
      expect(REGISTER_UPGRADES[index].cost).toBeGreaterThan(REGISTER_UPGRADES[index - 1].cost)
    }
  })

  it.each(REGISTER_UPGRADES.map((upgrade, index) => [index + 1, upgrade] as const))(
    'numbers upgrade %i in cost order',
    (number, upgrade) => {
      expect(upgrade).toMatchObject({
        id: `registerUpgrade${number}`,
        name: `Register Upgrade ${number}`,
      })
    },
  )

  it('lists upgrades in route order', () => {
    const routeIndex = (upgradeIndex: number) =>
      LOCATIONS.indexOf(locationById(REGISTER_UPGRADES[upgradeIndex].location))

    for (let index = 1; index < REGISTER_UPGRADES.length; index++) {
      expect(routeIndex(index)).toBeGreaterThanOrEqual(routeIndex(index - 1))
    }
  })

  it('never costs less than opening its location', () => {
    for (const upgrade of REGISTER_UPGRADES) {
      expect(upgrade.cost).toBeGreaterThanOrEqual(locationById(upgrade.location).openCost)
    }
  })

  it('unlocks at least one upgrade in every location', () => {
    const locations = new Set(REGISTER_UPGRADES.map((upgrade) => upgrade.location))

    for (const location of LOCATIONS) {
      expect(locations).toContain(location.id)
    }
  })
})

describe('availableRegisterUpgrades', () => {
  const ids = (owned: Parameters<typeof availableRegisterUpgrades>[0], martsOwned: number) =>
    availableRegisterUpgrades(owned, martsOwned).map((upgrade) => upgrade.id)

  it.each([
    [[], 1, ['registerUpgrade1']],
    [[], 2, ['registerUpgrade1', 'registerUpgrade2', 'registerUpgrade3']],
    [['registerUpgrade2'], 2, ['registerUpgrade1', 'registerUpgrade3']],
    [['registerUpgrade1'], 1, []],
    [
      ['registerUpgrade1', 'registerUpgrade2', 'registerUpgrade3'],
      3,
      ['registerUpgrade4', 'registerUpgrade5'],
    ],
    [
      [
        'registerUpgrade1',
        'registerUpgrade2',
        'registerUpgrade3',
        'registerUpgrade4',
        'registerUpgrade5',
        'registerUpgrade6',
      ],
      5,
      ['registerUpgrade7'],
    ],
    [
      [
        'registerUpgrade1',
        'registerUpgrade2',
        'registerUpgrade3',
        'registerUpgrade4',
        'registerUpgrade5',
        'registerUpgrade6',
        'registerUpgrade7',
      ],
      6,
      ['registerUpgrade8', 'registerUpgrade9'],
    ],
    [
      [
        'registerUpgrade1',
        'registerUpgrade2',
        'registerUpgrade3',
        'registerUpgrade4',
        'registerUpgrade5',
        'registerUpgrade6',
        'registerUpgrade7',
        'registerUpgrade8',
        'registerUpgrade9',
        'registerUpgrade10',
        'registerUpgrade11',
      ],
      8,
      ['registerUpgrade12'],
    ],
    [
      [
        'registerUpgrade1',
        'registerUpgrade2',
        'registerUpgrade3',
        'registerUpgrade4',
        'registerUpgrade5',
        'registerUpgrade6',
        'registerUpgrade7',
        'registerUpgrade8',
        'registerUpgrade9',
        'registerUpgrade10',
        'registerUpgrade11',
        'registerUpgrade12',
      ],
      9,
      ['registerUpgrade13', 'registerUpgrade14', 'registerUpgrade15'],
    ],
    [
      [
        'registerUpgrade1',
        'registerUpgrade2',
        'registerUpgrade3',
        'registerUpgrade4',
        'registerUpgrade5',
        'registerUpgrade6',
        'registerUpgrade7',
        'registerUpgrade8',
        'registerUpgrade9',
        'registerUpgrade10',
        'registerUpgrade11',
        'registerUpgrade12',
        'registerUpgrade13',
        'registerUpgrade14',
        'registerUpgrade15',
      ],
      10,
      ['registerUpgrade16'],
    ],
    [
      [
        'registerUpgrade1',
        'registerUpgrade2',
        'registerUpgrade3',
        'registerUpgrade4',
        'registerUpgrade5',
        'registerUpgrade6',
        'registerUpgrade7',
        'registerUpgrade8',
        'registerUpgrade9',
        'registerUpgrade10',
        'registerUpgrade11',
        'registerUpgrade12',
        'registerUpgrade13',
        'registerUpgrade14',
        'registerUpgrade15',
        'registerUpgrade16',
      ],
      11,
      ['registerUpgrade17'],
    ],
  ] as const)('with %j owned and %i locations offers %j', (owned, martsOwned, expected) => {
    expect(ids([...owned], martsOwned)).toEqual(expected)
  })
})
