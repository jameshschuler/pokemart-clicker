import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { PLAYABLE_LOCATIONS } from './locations'
import { loadGame } from './save'
import { emptyProducers, initialState, useGame } from './store'

function storeSave(state: object, savedAt: number | undefined = Date.now(), version = 5) {
  const storage = new Map([['mart-clicker:save', JSON.stringify({ version, savedAt, state })]])
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => storage.get(key) ?? null,
  })
}

beforeEach(() => {
  useGame.setState(initialState())
})

afterEach(() => {
  vi.useRealTimers()
})

describe('loadGame versions', () => {
  it.each([
    ['before the franchise', 3],
    ['before the producers were renamed', 4],
  ])('starts fresh from a save made %s', (_, version) => {
    storeSave({ ...initialState(), coins: 5_000 }, Date.now(), version)

    loadGame()

    expect(useGame.getState().coins).toBe(0)
  })
})

describe('loadGame achievements', () => {
  it('starts a save from before achievements with none earned', () => {
    const { achievements: _, ...older } = initialState()
    storeSave({ ...older, coins: 50 })

    loadGame()

    expect(useGame.getState()).toMatchObject({
      coins: 50,
      achievements: initialState().achievements,
    })
  })

  it('keeps earned tiers and drops achievements that no longer exist', () => {
    const state = initialState()
    storeSave({
      ...state,
      achievements: { ...state.achievements, customersServed: 2, retired: 1 },
    })

    loadGame()

    expect(useGame.getState().achievements).toEqual({
      ...state.achievements,
      customersServed: 2,
    })
  })
})

describe('loadGame repairs bad values', () => {
  it.each([
    ['too few marts', { martsOwned: 0 }, { martsOwned: 1 }],
    ['too many marts', { martsOwned: 40 }, { martsOwned: PLAYABLE_LOCATIONS }],
    ['negative coins', { coins: -50 }, { coins: 0 }],
    ['a blank mart name', { martName: '  ' }, { martName: 'Pallet PokéMart' }],
    ['a mart name that is not text', { martName: 7 }, { martName: 'Pallet PokéMart' }],
    ['non-numeric coins', { coins: 'lots' }, { coins: 0 }],
    ['floors before Celadon opens', { martsOwned: 6, floorsOpen: 3 }, { floorsOpen: 1 }],
    ['too many floors', { martsOwned: 7, floorsOpen: 9 }, { floorsOpen: 4 }],
    ['Eevee before Celadon opens', { martsOwned: 6, eevee: 'eevee' }, { eevee: null }],
    ['an unknown Eevee form', { martsOwned: 7, eevee: 'umbreon' }, { eevee: null }],
    ['an evolved Eevee', { martsOwned: 7, eevee: 'vaporeon' }, { eevee: 'vaporeon' }],
    [
      'League wins before Indigo Plateau opens',
      { martsOwned: 10, leagueWins: 2 },
      { leagueWins: 0 },
    ],
    ['too many League wins', { martsOwned: 11, leagueWins: 9 }, { leagueWins: 5 }],
    ['non-numeric League wins', { martsOwned: 11, leagueWins: 'all' }, { leagueWins: 0 }],
    ['a save from before the League', { martsOwned: 11, leagueWins: undefined }, { leagueWins: 0 }],
  ])('fixes %s', (_, saved, expected) => {
    storeSave({ ...initialState(), ...saved })

    loadGame()

    expect(useGame.getState()).toMatchObject(expected)
  })

  it.each([
    ['a negative count', -3, 0],
    ['a non-numeric count', 'many', 0],
    ['a large count', 120, 120],
  ])('loads %s of helping hands as %s', (_, saved, expected) => {
    storeSave({ ...initialState(), producers: { helpingHand: saved, clerk: 9 } })

    loadGame()

    expect(useGame.getState().producers).toEqual({ ...emptyProducers(), helpingHand: expected })
  })

  it.each([
    ['items that no longer exist', 2, ['antidote', 'rareCandy'], ['antidote']],
    ['items from a location not open yet', 1, ['antidote', 'hpUp'], []],
    ['the same item twice', 2, ['antidote', 'antidote'], ['antidote']],
    ['a list that is not a list', 2, 'antidote', []],
  ])('drops %s from stocked items', (_, martsOwned, stockedItems, expected) => {
    storeSave({ ...initialState(), martsOwned, stockedItems })

    loadGame()

    expect(useGame.getState().stockedItems).toEqual(expected)
  })

  it.each([
    [
      'upgrades from a location not open yet',
      1,
      ['registerUpgrade1', 'registerUpgrade3'],
      ['registerUpgrade1'],
    ],
    ['upgrades that no longer exist', 1, ['registerUpgrade1', 'goldCard'], ['registerUpgrade1']],
    [
      'upgrades saved under their old ids',
      1,
      ['secondTill', 'registerUpgrade1'],
      ['registerUpgrade1'],
    ],
    ['the same upgrade twice', 1, ['registerUpgrade1', 'registerUpgrade1'], ['registerUpgrade1']],
    ['a list that is not a list', 1, 'registerUpgrade1', []],
  ])('drops %s from register upgrades', (_, martsOwned, registerUpgrades, expected) => {
    storeSave({ ...initialState(), martsOwned, registerUpgrades })

    loadGame()

    expect(useGame.getState().registerUpgrades).toEqual(expected)
  })

  it.each([
    [
      'upgrades whose producer is not owned enough',
      ['employeeUpgrade1', 'employeeUpgrade2'],
      ['employeeUpgrade1'],
    ],
    ['upgrades that do not exist', ['employeeUpgrade1', 'employeeUpgrade9'], ['employeeUpgrade1']],
    ['the same upgrade twice', ['employeeUpgrade1', 'employeeUpgrade1'], ['employeeUpgrade1']],
    ['a list that is not a list', 'employeeUpgrade1', []],
  ])('drops %s from producer upgrades', (_, producerUpgrades, expected) => {
    const producers = { ...emptyProducers(), employee: 5 }
    storeSave({ ...initialState(), martsOwned: 2, producers, producerUpgrades })

    loadGame()

    expect(useGame.getState().producerUpgrades).toEqual(expected)
  })

  it('starts with no producer upgrades for a save from before them', () => {
    const { producerUpgrades: _, ...older } = initialState()
    storeSave(older)

    loadGame()

    expect(useGame.getState().producerUpgrades).toEqual([])
  })

  it('starts with nothing stocked for a save from before stocking', () => {
    const { stockedItems: _, ...older } = initialState()
    storeSave(older)

    loadGame()

    expect(useGame.getState().stockedItems).toEqual([])
  })
})

describe('loadGame offline earnings', () => {
  const NOW = 1_000_000

  function sellingPallet(paidUntil?: number) {
    const state = initialState()

    return {
      ...state,
      paidUntil,
      producers: { ...emptyProducers(), helpingHand: 10 },
    }
  }

  it('pays for the time since sales were last paid', () => {
    vi.useFakeTimers({ now: NOW })
    storeSave(sellingPallet(NOW - 600_000), NOW)

    loadGame()

    expect(useGame.getState()).toMatchObject({ coins: 600, paidUntil: NOW })
  })

  it('falls back to the save time for saves from before paidUntil', () => {
    vi.useFakeTimers({ now: NOW })
    storeSave(sellingPallet(), NOW - 600_000)

    loadGame()

    expect(useGame.getState().coins).toBeCloseTo(600)
  })

  it.each([
    ['a save from the future', NOW + 600_000],
    ['a save with no timestamp', undefined],
  ])('pays nothing for %s', (_, savedAt) => {
    vi.useFakeTimers({ now: NOW })
    storeSave(sellingPallet(), savedAt)

    loadGame()

    expect(useGame.getState()).toMatchObject({ coins: 0, awayReport: undefined })
  })
})
