import { REGISTER_UPGRADE_SALE_MULTIPLIER, REGISTER_UPGRADE_SHARE } from './economy'
import { formatPercent } from './format'
import { locationById } from './locations'
import { producerById } from './producers'
import {
  availableProducerUpgrades,
  PRODUCER_UPGRADE_MULTIPLIER,
  PRODUCER_UPGRADES,
  type ProducerUpgrade,
  type ProducerUpgradeId,
} from './producerUpgrades'
import type { GameState } from './store'
import {
  availableRegisterUpgrades,
  REGISTER_UPGRADES,
  type RegisterUpgrade,
  type RegisterUpgradeId,
} from './upgrades'

export type UpgradeId = RegisterUpgradeId | ProducerUpgradeId

export type UpgradeOffer =
  { kind: 'register'; upgrade: RegisterUpgrade } | { kind: 'producer'; upgrade: ProducerUpgrade }

type BoughtUpgrades = Pick<GameState, 'registerUpgrades' | 'producerUpgrades'>

export type UpgradeState = BoughtUpgrades & Pick<GameState, 'martsOwned' | 'producers'>

const asRegister = (upgrade: RegisterUpgrade): UpgradeOffer => ({ kind: 'register', upgrade })
const asProducer = (upgrade: ProducerUpgrade): UpgradeOffer => ({ kind: 'producer', upgrade })

/** Every upgrade in the game, register ones first, bought or not. */
export const ALL_UPGRADES: UpgradeOffer[] = [
  ...REGISTER_UPGRADES.map(asRegister),
  ...PRODUCER_UPGRADES.map(asProducer),
]

export function upgradesOwned(state: BoughtUpgrades): number {
  return state.registerUpgrades.length + state.producerUpgrades.length
}

/** Every register and producer upgrade on offer, cheapest first. */
export function upgradeOffers(state: UpgradeState): UpgradeOffer[] {
  return [
    ...availableRegisterUpgrades(state.registerUpgrades, state.martsOwned).map(asRegister),
    ...availableProducerUpgrades(state.producerUpgrades, state.producers).map(asProducer),
  ].sort((cheaper, pricier) => cheaper.upgrade.cost - pricier.upgrade.cost)
}

/** The bought-upgrade lists with this offer added to its own kind's list. */
export function withUpgrade(state: BoughtUpgrades, offer: UpgradeOffer): Partial<BoughtUpgrades> {
  if (offer.kind === 'register') {
    return { registerUpgrades: [...state.registerUpgrades, offer.upgrade.id] }
  }

  return { producerUpgrades: [...state.producerUpgrades, offer.upgrade.id] }
}

export function upgradeEffect(offer: UpgradeOffer): string {
  if (offer.kind === 'register') {
    return `×${REGISTER_UPGRADE_SALE_MULTIPLIER} sale, +${formatPercent(REGISTER_UPGRADE_SHARE)} of income per click`
  }

  return `×${PRODUCER_UPGRADE_MULTIPLIER} sales from ${producerById(offer.upgrade.producer).plural}`
}

/** What unlocks an upgrade you haven't bought: its location, or how many of its producer. */
export function upgradeUnlock(offer: UpgradeOffer): string {
  if (offer.kind === 'register') {
    return locationById(offer.upgrade.location).name
  }

  const producer = producerById(offer.upgrade.producer)

  return `Own ${offer.upgrade.goal} ${offer.upgrade.goal === 1 ? producer.name : producer.plural}`
}
