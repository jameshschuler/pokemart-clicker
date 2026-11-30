import { isLocationOpen, type LocationId } from './locations'

export type ProducerId =
  | 'helpingHand'
  | 'deliveryBike'
  | 'vendingMachine'
  | 'employee'
  | 'deliveryTruck'
  | 'medicineLab'
  | 'trader'
  | 'factory'
  | 'tmWorkshop'
  | 'berryFarm'
  | 'regionalOffice'
  | 'researchLab'
  | 'leagueShop'

export interface Producer {
  id: ProducerId
  name: string
  plural: string
  description: string
  /** The location whose opening makes it available. */
  location: LocationId
  baseCost: number
  /** Sales a second, each worth the sale value. */
  salesPerSecond: number
}

export const PRODUCERS: Producer[] = [
  {
    id: 'helpingHand',
    name: 'Helping Hand',
    plural: 'Helping Hands',
    description: 'Rings up a sale at the register every 10 seconds, so you don’t have to.',
    location: 'pallet',
    baseCost: 15,
    salesPerSecond: 0.1,
  },
  {
    id: 'deliveryBike',
    name: 'Delivery Bike',
    plural: 'Delivery Bikes',
    description: 'Rides orders out to trainers on Route 1.',
    location: 'pallet',
    baseCost: 100,
    salesPerSecond: 1,
  },
  {
    id: 'vendingMachine',
    name: 'Vending Machine',
    plural: 'Vending Machines',
    description: 'Sells outside the door, day and night.',
    location: 'pallet',
    baseCost: 1_100,
    salesPerSecond: 8,
  },
  {
    id: 'employee',
    name: 'Employee',
    plural: 'Employees',
    description:
      'Stocks shelves, rings up sales and keeps trainers heading for Viridian Forest supplied.',
    location: 'viridian',
    baseCost: 12_000,
    salesPerSecond: 47,
  },
  {
    id: 'deliveryTruck',
    name: 'Delivery Truck',
    plural: 'Delivery Trucks',
    description: 'Hauls crates up the road to Pewter and back down with orders for Mt. Moon.',
    location: 'pewter',
    baseCost: 130_000,
    salesPerSecond: 260,
  },
  {
    id: 'medicineLab',
    name: 'Medicine Lab',
    plural: 'Medicine Labs',
    description: 'Brews Potions, Antidotes and every Heal with fresh water from Cerulean.',
    location: 'cerulean',
    baseCost: 1_400_000,
    salesPerSecond: 1_400,
  },
  {
    id: 'trader',
    name: 'Trader',
    plural: 'Traders',
    description: 'Ships stock in and out of Vermilion Harbor, trading with ports overseas.',
    location: 'vermilion',
    baseCost: 20_000_000,
    salesPerSecond: 7_800,
  },
  {
    id: 'factory',
    name: 'Factory',
    plural: 'Factories',
    description:
      'Turns out Poké Balls, Repels and Escape Ropes on Route 8, just outside Lavender Town.',
    location: 'lavender',
    baseCost: 330_000_000,
    salesPerSecond: 44_000,
  },
  {
    id: 'tmWorkshop',
    name: 'TM Workshop',
    plural: 'TM Workshops',
    description: 'Presses blank discs and burns moves onto them for the Department Store’s 2F.',
    location: 'celadon',
    baseCost: 1_500_000_000,
    salesPerSecond: 200_000,
  },
  {
    id: 'berryFarm',
    name: 'Berry Farm',
    plural: 'Berry Farms',
    description:
      'Grows Berries in the fields outside the Safari Zone, picked fresh for the shelves.',
    location: 'fuchsia',
    baseCost: 20_000_000_000,
    salesPerSecond: 1_600_000,
  },
  {
    id: 'regionalOffice',
    name: 'Regional Office',
    plural: 'Regional Offices',
    description: 'Runs a district of marts from an office in Saffron, next door to Silph Co.',
    location: 'saffron',
    baseCost: 150_000_000_000,
    salesPerSecond: 10_000_000,
  },
  {
    id: 'researchLab',
    name: 'Research Lab',
    plural: 'Research Labs',
    description: 'Develops new items at the Pokémon Lab on Cinnabar Island.',
    location: 'cinnabar',
    baseCost: 1_300_000_000_000,
    salesPerSecond: 65_000_000,
  },
  {
    id: 'leagueShop',
    name: 'League Shop',
    plural: 'League Shops',
    description: 'Sells official Pokémon League gear at every Gym in Kanto.',
    location: 'indigoPlateau',
    baseCost: 8_000_000_000_000,
    salesPerSecond: 430_000_000,
  },
]

export function nextLockedProducer(martsOwned: number): Producer | undefined {
  return PRODUCERS.find((producer) => !isLocationOpen(producer.location, martsOwned))
}
