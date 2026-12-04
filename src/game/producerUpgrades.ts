import type { Producers } from './economy'
import { type Producer, type ProducerId, PRODUCERS } from './producers'

/** How many of a producer each of its upgrades needs before it's on offer. */
export const PRODUCER_UPGRADE_GOALS = [1, 10, 25, 50] as const
/** Each upgrade's cost, as a multiple of its producer's base cost. One per goal. */
export const PRODUCER_UPGRADE_COST_MULTIPLES = [10, 100, 2_500, 150_000] as const
/** Each upgrade multiplies its producer's sales by this much. */
export const PRODUCER_UPGRADE_MULTIPLIER = 2

type Tier = 1 | 2 | 3 | 4

export type ProducerUpgradeId = `${ProducerId}Upgrade${Tier}`

export interface ProducerUpgrade {
  id: ProducerUpgradeId
  name: string
  producer: ProducerId
  /** Owned producers needed before it's on offer. */
  goal: number
  cost: number
}

function upgradesFor(producer: Producer): ProducerUpgrade[] {
  return PRODUCER_UPGRADE_GOALS.map((goal, index) => {
    const tier = (index + 1) as Tier

    return {
      id: `${producer.id}Upgrade${tier}`,
      name: `${producer.name} Upgrade ${tier}`,
      producer: producer.id,
      goal,
      cost: producer.baseCost * PRODUCER_UPGRADE_COST_MULTIPLES[index],
    }
  })
}

/** Every producer's upgrades, in producer order then tier order. */
export const PRODUCER_UPGRADES: ProducerUpgrade[] = PRODUCERS.flatMap(upgradesFor)

/** Upgrades whose producer is owned enough, bought or not. */
export function unlockedProducerUpgrades(producers: Producers): ProducerUpgrade[] {
  return PRODUCER_UPGRADES.filter((upgrade) => producers[upgrade.producer] >= upgrade.goal)
}

/** Upgrades on offer: unlocked and not bought yet. */
export function availableProducerUpgrades(
  owned: ProducerUpgradeId[],
  producers: Producers,
): ProducerUpgrade[] {
  const ownedIds = new Set(owned)

  return unlockedProducerUpgrades(producers).filter((upgrade) => !ownedIds.has(upgrade.id))
}

const UPGRADE_BY_ID = new Map(PRODUCER_UPGRADES.map((upgrade) => [upgrade.id, upgrade]))

/** How much each producer's sales are multiplied by its bought upgrades. */
export function producerMultipliers(owned: ProducerUpgradeId[]): Record<ProducerId, number> {
  const multipliers = Object.fromEntries(PRODUCERS.map((producer) => [producer.id, 1])) as Record<
    ProducerId,
    number
  >

  for (const upgradeId of owned) {
    multipliers[UPGRADE_BY_ID.get(upgradeId)!.producer] *= PRODUCER_UPGRADE_MULTIPLIER
  }

  return multipliers
}

/** How much one producer's sales are multiplied by its bought upgrades. */
export function producerMultiplier(owned: ProducerUpgradeId[], producerId: ProducerId): number {
  const bought = owned.filter((upgradeId) => UPGRADE_BY_ID.get(upgradeId)!.producer === producerId)

  return PRODUCER_UPGRADE_MULTIPLIER ** bought.length
}
