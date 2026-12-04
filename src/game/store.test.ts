import { beforeEach, describe, expect, it } from 'vitest'
import { LOCATIONS } from './locations'
import { PRODUCERS } from './producers'
import { emptyProducers, initialState, useGame } from './store'

beforeEach(() => {
  useGame.setState(initialState())
})

/** Each helping hand earns ₽0.1/s: a ₽1 sale every 10 seconds. */
function lendHands(hands: number) {
  useGame.setState({ producers: { ...emptyProducers(), helpingHand: hands } })
}

describe('serveCustomer', () => {
  it('earns one sale per click', () => {
    expect(useGame.getState().serveCustomer()).toBe(1)
    expect(useGame.getState().coins).toBe(1)
  })

  it('earns the stocked sale value', () => {
    useGame.setState({ stockedItems: ['antidote', 'pokeBall'] })

    expect(useGame.getState().serveCustomer()).toBeCloseTo(1.3)
  })
})

describe('buyProducer', () => {
  it('buys a helping hand', () => {
    useGame.setState({ coins: 100 })

    useGame.getState().buyProducer('helpingHand', 1)

    expect(useGame.getState()).toMatchObject({ coins: 85, producers: { helpingHand: 1 } })
  })

  it('raises the price 15% per purchase', () => {
    useGame.setState({ coins: 1e6 })

    useGame.getState().buyProducer('helpingHand', 10)

    expect(useGame.getState().coins).toBeCloseTo(1e6 - (15 * (1.15 ** 10 - 1)) / 0.15)
  })

  it('refuses without enough coins', () => {
    useGame.setState({ coins: 14 })

    useGame.getState().buyProducer('helpingHand', 1)

    expect(useGame.getState()).toMatchObject({ coins: 14, producers: { helpingHand: 0 } })
  })
})

describe('buyProducer location', () => {
  it('refuses a producer whose location is not open', () => {
    useGame.setState({ coins: 1e9 })

    useGame.getState().buyProducer('employee', 1)

    expect(useGame.getState()).toMatchObject({
      coins: 1e9,
      producers: { employee: 0 },
    })
  })

  const routeIndex = new Map(LOCATIONS.map((location, index) => [location.id, index]))
  const martsNeeded = PRODUCERS.map((producer) => ({
    producerId: producer.id,
    marts: (routeIndex.get(producer.location) ?? 0) + 1,
  }))

  it.each(martsNeeded.filter(({ marts }) => marts > 1))(
    'refuses $producerId with fewer than $marts locations open',
    ({ producerId, marts }) => {
      useGame.setState({ coins: 1e15, martsOwned: marts - 1 })

      useGame.getState().buyProducer(producerId, 1)

      expect(useGame.getState().producers[producerId]).toBe(0)
    },
  )

  it.each(martsNeeded)('sells $producerId with $marts locations open', ({ producerId, marts }) => {
    useGame.setState({ coins: 1e15, martsOwned: marts })

    useGame.getState().buyProducer(producerId, 1)

    expect(useGame.getState().producers[producerId]).toBe(1)
  })
})

describe('openNextLocation', () => {
  function readyForViridian(coins: number) {
    useGame.setState({ coins, producers: { ...emptyProducers(), deliveryBike: 5 } })
  }

  it('opens Viridian and charges its cost', () => {
    readyForViridian(1_200)

    useGame.getState().openNextLocation()

    expect(useGame.getState()).toMatchObject({ martsOwned: 2, coins: 200 })
  })

  it('refuses without enough income', () => {
    useGame.setState({ coins: 1e9 })

    useGame.getState().openNextLocation()

    expect(useGame.getState()).toMatchObject({ martsOwned: 1, coins: 1e9 })
  })

  it('refuses without enough coins', () => {
    readyForViridian(999)

    useGame.getState().openNextLocation()

    expect(useGame.getState().martsOwned).toBe(1)
  })

  it('stops at the last playable location', () => {
    readyForViridian(1e9)
    useGame.setState({ martsOwned: 2 })

    useGame.getState().openNextLocation()

    expect(useGame.getState().martsOwned).toBe(2)
  })
})

describe('challengeTrainer', () => {
  function readyForLorelei(coins: number) {
    useGame.setState({
      coins,
      martsOwned: LOCATIONS.length,
      producers: { ...emptyProducers(), stadium: 1_000 },
    })
  }

  it('beats Lorelei, charges the cost and earns the first League tier', () => {
    readyForLorelei(155e12)

    useGame.getState().challengeTrainer()

    expect(useGame.getState()).toMatchObject({
      leagueWins: 1,
      coins: 5e12,
      achievements: { league: 1 },
    })
  })

  it('refuses without enough coins', () => {
    readyForLorelei(1e12)

    useGame.getState().challengeTrainer()

    expect(useGame.getState()).toMatchObject({ leagueWins: 0, coins: 1e12 })
  })

  it('refuses before Indigo Plateau opens', () => {
    readyForLorelei(155e12)
    useGame.setState({ martsOwned: LOCATIONS.length - 1 })

    useGame.getState().challengeTrainer()

    expect(useGame.getState().leagueWins).toBe(0)
  })

  it('stops after the Champion', () => {
    readyForLorelei(1e15)
    useGame.setState({ leagueWins: 5 })

    useGame.getState().challengeTrainer()

    expect(useGame.getState()).toMatchObject({ leagueWins: 5, coins: 1e15 })
  })
})

describe('stockItem', () => {
  it('stocks an item from an open location and raises the sale value', () => {
    useGame.setState({ coins: 2_000, martsOwned: 2 })

    useGame.getState().stockItem('antidote')

    expect(useGame.getState()).toMatchObject({ coins: 500, stockedItems: ['antidote'] })
  })

  it.each([
    ['from a location not yet open', 1e9, 1, [], 'antidote'],
    ['already stocked', 1e9, 2, ['antidote'], 'antidote'],
    ['without enough coins', 1_499, 2, [], 'antidote'],
    ['that is the starting item', 1e9, 2, [], 'potion'],
  ] as const)('refuses an item %s', (_, coins, martsOwned, stockedItems, itemId) => {
    useGame.setState({ coins, martsOwned, stockedItems: [...stockedItems] })

    useGame.getState().stockItem(itemId)

    expect(useGame.getState().coins).toBe(coins)
  })
})

describe('openNextFloor', () => {
  it('opens the next Department Store floor and charges its cost', () => {
    useGame.setState({ coins: 1.5e9, martsOwned: 7 })

    useGame.getState().openNextFloor()

    expect(useGame.getState()).toMatchObject({ floorsOpen: 2, coins: 0.5e9 })
  })

  it.each([
    ['before Celadon opens', 1e12, 6, 1],
    ['without enough coins', 1e9 - 1, 7, 1],
    ['once the roof is open', 1e12, 7, 4],
  ])('refuses %s', (_, coins, martsOwned, floorsOpen) => {
    useGame.setState({ coins, martsOwned, floorsOpen })

    useGame.getState().openNextFloor()

    expect(useGame.getState()).toMatchObject({ coins, floorsOpen })
  })

  it('lets the new floor’s items be stocked', () => {
    useGame.setState({ coins: 2e9, martsOwned: 7 })

    useGame.getState().openNextFloor()
    useGame.getState().stockItem('fireStone')

    expect(useGame.getState().stockedItems).toEqual(['fireStone'])
  })
})

describe('findEevee', () => {
  it('finds Eevee once Celadon is open and earns its hidden achievement', () => {
    useGame.setState({ martsOwned: 7 })

    useGame.getState().findEevee()

    expect(useGame.getState()).toMatchObject({ eevee: 'eevee', achievements: { eevee: 1 } })
  })

  it('does nothing before Celadon opens', () => {
    useGame.getState().findEevee()

    expect(useGame.getState().eevee).toBeNull()
  })

  it('leaves an evolved Eevee alone', () => {
    useGame.setState({ martsOwned: 7, eevee: 'flareon' })

    useGame.getState().findEevee()

    expect(useGame.getState().eevee).toBe('flareon')
  })
})

describe('evolveEevee', () => {
  it.each([
    ['fireStone', 'flareon'],
    ['waterStone', 'vaporeon'],
    ['thunderStone', 'jolteon'],
  ] as const)('uses a stocked %s to evolve into %s', (stone, form) => {
    useGame.setState({ martsOwned: 7, eevee: 'eevee', stockedItems: [stone] })

    useGame.getState().evolveEevee(form)

    expect(useGame.getState()).toMatchObject({ eevee: form, achievements: { [form]: 1 } })
  })

  it.each([
    ['without its stone stocked', 'eevee', ['waterStone']],
    ['before Eevee is found', null, ['fireStone']],
    ['once Eevee has already evolved', 'jolteon', ['fireStone']],
  ] as const)('refuses %s', (_, eevee, stockedItems) => {
    useGame.setState({ martsOwned: 7, eevee, stockedItems: [...stockedItems] })

    useGame.getState().evolveEevee('flareon')

    expect(useGame.getState().eevee).toBe(eevee)
  })
})

describe('buyUpgrade: register upgrades', () => {
  it('buys an upgrade from an open location and raises the click value', () => {
    useGame.setState({ coins: 300, producers: { ...emptyProducers(), deliveryBike: 10 } })

    useGame.getState().buyUpgrade('registerUpgrade1')
    const earned = useGame.getState().serveCustomer()

    expect(useGame.getState()).toMatchObject({ registerUpgrades: ['registerUpgrade1'] })
    expect(earned).toBeCloseTo(2 + 0.06 * 10)
    expect(useGame.getState().coins).toBeCloseTo(50 + earned)
  })

  it('leaves income per second alone', () => {
    useGame.setState({
      producers: { ...emptyProducers(), deliveryBike: 10 },
      registerUpgrades: ['registerUpgrade1'],
    })

    useGame.getState().tick(1)

    expect(useGame.getState().coins).toBeCloseTo(10)
  })

  it('refuses an upgrade whose location is not open', () => {
    useGame.setState({ coins: 1e9 })

    useGame.getState().buyUpgrade('registerUpgrade3')

    expect(useGame.getState()).toMatchObject({ coins: 1e9, registerUpgrades: [] })
  })

  it('sells upgrades from an open location in any order', () => {
    useGame.setState({ coins: 1e9, martsOwned: 2 })

    useGame.getState().buyUpgrade('registerUpgrade3')

    expect(useGame.getState().registerUpgrades).toEqual(['registerUpgrade3'])
  })

  it('refuses buying the same upgrade twice', () => {
    useGame.setState({ coins: 1e9, registerUpgrades: ['registerUpgrade1'] })

    useGame.getState().buyUpgrade('registerUpgrade1')

    expect(useGame.getState()).toMatchObject({ coins: 1e9, registerUpgrades: ['registerUpgrade1'] })
  })

  it('refuses without enough coins', () => {
    useGame.setState({ coins: 249 })

    useGame.getState().buyUpgrade('registerUpgrade1')

    expect(useGame.getState().registerUpgrades).toEqual([])
  })
})

describe('buyUpgrade: producer upgrades', () => {
  it('buys an unlocked upgrade and doubles that producer', () => {
    useGame.setState({ coins: 150, producers: { ...emptyProducers(), helpingHand: 1 } })

    useGame.getState().buyUpgrade('helpingHandUpgrade1')
    useGame.getState().tick(10)

    expect(useGame.getState()).toMatchObject({ producerUpgrades: ['helpingHandUpgrade1'] })
    expect(useGame.getState().coins).toBeCloseTo(2)
  })

  it('refuses before enough of its producer are owned', () => {
    useGame.setState({ coins: 1e9, producers: { ...emptyProducers(), helpingHand: 9 } })

    useGame.getState().buyUpgrade('helpingHandUpgrade2')

    expect(useGame.getState()).toMatchObject({ coins: 1e9, producerUpgrades: [] })
  })

  it('refuses buying the same upgrade twice', () => {
    useGame.setState({
      coins: 1e9,
      producers: { ...emptyProducers(), helpingHand: 1 },
      producerUpgrades: ['helpingHandUpgrade1'],
    })

    useGame.getState().buyUpgrade('helpingHandUpgrade1')

    expect(useGame.getState().coins).toBe(1e9)
  })

  it('refuses without enough coins', () => {
    useGame.setState({ coins: 149, producers: { ...emptyProducers(), helpingHand: 1 } })

    useGame.getState().buyUpgrade('helpingHandUpgrade1')

    expect(useGame.getState().producerUpgrades).toEqual([])
  })
})

describe('lifetime stats', () => {
  it('counts clicks and click earnings', () => {
    useGame.getState().serveCustomer()
    useGame.getState().serveCustomer()

    expect(useGame.getState().stats).toMatchObject({ clicks: 2, clickEarnings: 2 })
  })

  it('counts money spent', () => {
    useGame.setState({ coins: 1e6 })

    useGame.getState().buyProducer('helpingHand', 10)
    useGame.getState().buyUpgrade('registerUpgrade1')

    const { stats, coins } = useGame.getState()
    expect(stats.totalSpent).toBeCloseTo(1e6 - coins)
  })

  it('ignores refused purchases', () => {
    useGame.getState().buyProducer('helpingHand', 1)

    expect(useGame.getState().stats.totalSpent).toBe(0)
  })

  it('counts play time and sales earnings', () => {
    lendHands(10)

    useGame.getState().tick(3)

    expect(useGame.getState().stats).toMatchObject({ playSeconds: 3, salesEarnings: 3 })
  })
})

describe('tick', () => {
  it('pays sales with the franchise bonus', () => {
    useGame.setState({ martsOwned: 3, producers: { ...emptyProducers(), helpingHand: 10 } })

    useGame.getState().tick(2)

    expect(useGame.getState().coins).toBeCloseTo(1 * 1.1 * 2)
  })
})

describe('achievements', () => {
  it('are earned on the next tick and boost sales', () => {
    lendHands(1)
    useGame.setState((state) => ({ stats: { ...state.stats, clicks: 100 } }))

    useGame.getState().tick(0)
    const before = useGame.getState().coins
    useGame.getState().tick(1)

    expect(useGame.getState().achievements).toMatchObject({
      customersServed: 1,
      helpingHandOwned: 1,
    })
    expect(useGame.getState().coins - before).toBeCloseTo(0.1 * 1.02)
  })
})

describe('tick across a gap', () => {
  it('pays time away in full and reports it', () => {
    lendHands(10)

    useGame.getState().tick(1200)

    expect(useGame.getState()).toMatchObject({
      coins: 1200,
      stats: { salesEarnings: 0, awayEarnings: 1200, playSeconds: 0 },
      awayReport: { seconds: 1200, earned: 1200 },
    })
  })

  it('pays a long time away in full', () => {
    lendHands(10)

    useGame.getState().tick(24 * 3600)

    expect(useGame.getState()).toMatchObject({
      coins: 24 * 3600,
      awayReport: { seconds: 24 * 3600 },
    })
  })

  it('counts a gap under 15 minutes as play, with no report', () => {
    lendHands(10)

    useGame.getState().tick(899)

    expect(useGame.getState()).toMatchObject({
      stats: { awayEarnings: 0, playSeconds: 899 },
      awayReport: undefined,
    })
  })

  it('shows no report when nobody was working', () => {
    useGame.getState().tick(3600)

    expect(useGame.getState().awayReport).toBeUndefined()
  })

  it('clears the report when dismissed', () => {
    lendHands(10)
    useGame.getState().tick(1200)

    useGame.getState().dismissAwayReport()

    expect(useGame.getState().awayReport).toBeUndefined()
  })
})

describe('advanceTo', () => {
  it('pays for the wall-clock time since sales were last paid', () => {
    lendHands(10)
    useGame.setState({ paidUntil: 1_000 })

    useGame.getState().advanceTo(601_000)

    expect(useGame.getState()).toMatchObject({ coins: 600, paidUntil: 601_000 })
  })

  it('pays nothing when the clock goes backwards', () => {
    lendHands(10)
    useGame.setState({ paidUntil: 1_000 })

    useGame.getState().advanceTo(500)

    expect(useGame.getState()).toMatchObject({ coins: 0, paidUntil: 500 })
  })
})

describe('renameMart', () => {
  it('saves a cleaned name', () => {
    useGame.getState().renameMart('  Cerulean Supply Co.  ')

    expect(useGame.getState().martName).toBe('Cerulean Supply Co.')
  })

  it('falls back to the default for a blank name', () => {
    useGame.getState().renameMart('Cerulean Supply Co.')

    useGame.getState().renameMart('   ')

    expect(useGame.getState().martName).toBe('Pallet PokéMart')
  })
})

describe('reset', () => {
  it('wipes progress but keeps the mart name', () => {
    useGame.setState({ martName: 'Cerulean Supply Co.', coins: 500, martsOwned: 3 })

    useGame.getState().reset()

    expect(useGame.getState()).toMatchObject({
      martName: 'Cerulean Supply Co.',
      coins: 0,
      martsOwned: 1,
    })
  })
})
