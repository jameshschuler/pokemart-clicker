import type { EarnedAchievements } from './achievements'
import type { ItemId } from './items'
import { type LeagueTrainer, nextTrainer } from './league'
import { type MartLocation, nextLocation } from './locations'
import { type Producer, type ProducerId, PRODUCERS } from './producers'
import { producerMultiplier, producerMultipliers, type ProducerUpgradeId } from './producerUpgrades'
import { saleValue } from './stocking'
import type { RegisterUpgradeId } from './upgrades'

export const COST_GROWTH = 1.15
export const LOCATION_BONUS = 0.05
export const ACHIEVEMENT_BONUS = 0.01
/** Each League battle won adds this to all sales. */
export const LEAGUE_WIN_BONUS = 0.1
/** Every click also serves this share of income per second from the queue. */
export const CLICK_INCOME_SHARE = 0.01
/** Each register upgrade adds this share of income per second to every click. */
export const REGISTER_UPGRADE_SHARE = 0.05
/** Each register upgrade multiplies the sale a click makes by this much. */
export const REGISTER_UPGRADE_SALE_MULTIPLIER = 2
/** Gaps this long count as time away: paid in full, with a welcome back report. */
export const AWAY_SECONDS = 15 * 60

export type BuyAmount = 1 | 10 | 'max'

/** How many of each producer the franchise owns. */
export type Producers = Record<ProducerId, number>

/** Everything that sets franchise income. */
export interface Franchise {
  producers: Producers
  stockedItems: ItemId[]
  martsOwned: number
  registerUpgrades: RegisterUpgradeId[]
  producerUpgrades: ProducerUpgradeId[]
  achievements: EarnedAchievements
  /** League battles won, in order. */
  leagueWins: number
}

/** Total cost of buying `count` units when `owned` are already owned. */
export function bulkCost(baseCost: number, owned: number, count: number): number {
  if (count <= 0) {
    return 0
  }

  return (baseCost * COST_GROWTH ** owned * (COST_GROWTH ** count - 1)) / (COST_GROWTH - 1)
}

/** Most units affordable with `coins` when `owned` are already owned. */
export function maxAffordable(baseCost: number, owned: number, coins: number): number {
  const next = baseCost * COST_GROWTH ** owned
  if (coins < next) {
    return 0
  }

  const count = Math.floor(Math.log((coins * (COST_GROWTH - 1)) / next + 1) / Math.log(COST_GROWTH))

  // Guard against floating-point overshoot at exact boundaries.
  return bulkCost(baseCost, owned, count) > coins ? count - 1 : count
}

/** Seconds of income until `coins` reach `cost`: 0 if affordable now, Infinity with no income. */
export function secondsUntilAffordable(cost: number, coins: number, income: number): number {
  if (coins >= cost) {
    return 0
  }

  return income > 0 ? (cost - coins) / income : Infinity
}

/** Units and price for a purchase. For 'max', buys at least one so the price shown is the next unit. */
export function purchaseQuote(
  baseCost: number,
  owned: number,
  coins: number,
  amount: BuyAmount,
): { count: number; cost: number } {
  const count = amount === 'max' ? Math.max(1, maxAffordable(baseCost, owned, coins)) : amount

  return { count, cost: bulkCost(baseCost, owned, count) }
}

export interface FranchiseBonus {
  extraLocations: number
  achievementTiers: number
  leagueWins: number
  fromLocations: number
  fromAchievements: number
  fromLeague: number
  total: number
}

export function achievementTiers(earned: EarnedAchievements): number {
  return Object.values(earned).reduce((sum, tiers) => sum + tiers, 0)
}

/** +5% per location after Pallet, +1% per achievement tier and +10% per League win. */
export function franchiseBonus({
  martsOwned,
  achievements,
  leagueWins,
}: Franchise): FranchiseBonus {
  const extraLocations = martsOwned - 1
  const tiers = achievementTiers(achievements)
  const fromLocations = LOCATION_BONUS * extraLocations
  const fromAchievements = ACHIEVEMENT_BONUS * tiers
  const fromLeague = LEAGUE_WIN_BONUS * leagueWins

  return {
    extraLocations,
    achievementTiers: tiers,
    leagueWins,
    fromLocations,
    fromAchievements,
    fromLeague,
    total: fromLocations + fromAchievements + fromLeague,
  }
}

export function franchiseMultiplier(franchise: Franchise): number {
  return 1 + franchiseBonus(franchise).total
}

/** Sales per second from every producer, with producer upgrades but before the franchise bonus. */
export function salesPerSecond(
  producers: Producers,
  producerUpgrades: ProducerUpgradeId[],
): number {
  const multipliers = producerMultipliers(producerUpgrades)

  return PRODUCERS.reduce(
    (sum, producer) =>
      sum + producer.salesPerSecond * multipliers[producer.id] * producers[producer.id],
    0,
  )
}

/** ₽ per second one of a producer earns, its upgrades and the franchise bonus included. */
export function producerIncome(franchise: Franchise, producer: Producer): number {
  const multiplier = producerMultiplier(franchise.producerUpgrades, producer.id)

  return (
    producer.salesPerSecond *
    multiplier *
    saleValue(franchise.stockedItems) *
    franchiseMultiplier(franchise)
  )
}

/** ₽ per second for the whole franchise. */
export function incomePerSecond(franchise: Franchise): number {
  const { producers, producerUpgrades, stockedItems } = franchise

  return (
    salesPerSecond(producers, producerUpgrades) *
    saleValue(stockedItems) *
    franchiseMultiplier(franchise)
  )
}

/** Share of income per second each click adds: 1% from the queue plus 5% per register upgrade. */
export function clickIncomeShare(registerUpgrades: RegisterUpgradeId[]): number {
  return CLICK_INCOME_SHARE + REGISTER_UPGRADE_SHARE * registerUpgrades.length
}

export function clickSaleMultiplier(registerUpgrades: RegisterUpgradeId[]): number {
  return REGISTER_UPGRADE_SALE_MULTIPLIER ** registerUpgrades.length
}

/**
 * One click is one sale with the franchise bonus, doubled per register upgrade,
 * plus a share of income per second.
 */
export function clickValue(franchise: Franchise): number {
  const sale = saleValue(franchise.stockedItems) * franchiseMultiplier(franchise)
  const income = incomePerSecond(franchise)
  const { registerUpgrades } = franchise

  return sale * clickSaleMultiplier(registerUpgrades) + clickIncomeShare(registerUpgrades) * income
}

export interface OpenRequirements {
  location: MartLocation
  hasCoins: boolean
  hasIncome: boolean
  ready: boolean
}

/** What's needed to open the next location, or undefined when no location can open yet. */
export function openRequirements(
  franchise: Franchise,
  coins: number,
): OpenRequirements | undefined {
  const location = nextLocation(franchise.martsOwned)
  if (!location) {
    return undefined
  }

  const hasCoins = coins >= location.openCost
  const hasIncome = incomePerSecond(franchise) >= location.requiredIncome

  return { location, hasCoins, hasIncome, ready: hasCoins && hasIncome }
}

export interface AwayReport {
  seconds: number
  earned: number
}

export interface ChallengeRequirements {
  trainer: LeagueTrainer
  hasCoins: boolean
  hasIncome: boolean
  ready: boolean
}

/** What's needed to battle the next League trainer, or undefined when there's no one to battle. */
export function challengeRequirements(
  franchise: Franchise,
  coins: number,
): ChallengeRequirements | undefined {
  const trainer = nextTrainer(franchise.martsOwned, franchise.leagueWins)
  if (!trainer) {
    return undefined
  }

  const hasCoins = coins >= trainer.challengeCost
  const hasIncome = incomePerSecond(franchise) >= trainer.requiredIncome

  return { trainer, hasCoins, hasIncome, ready: hasCoins && hasIncome }
}
