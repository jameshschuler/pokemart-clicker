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
  | 'tmPlant'
  | 'berryFarm'
  | 'regionalOffice'
  | 'researchLab'
  | 'stadium'

export interface Producer {
  id: ProducerId
  name: string
  plural: string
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
    location: 'pallet',
    baseCost: 15,
    salesPerSecond: 0.1,
  },
  {
    id: 'deliveryBike',
    name: 'Delivery Bike',
    plural: 'Delivery Bikes',
    location: 'pallet',
    baseCost: 100,
    salesPerSecond: 1,
  },
  {
    id: 'vendingMachine',
    name: 'Vending Machine',
    plural: 'Vending Machines',
    location: 'pallet',
    baseCost: 1_100,
    salesPerSecond: 8,
  },
  {
    id: 'employee',
    name: 'Employee',
    plural: 'Employees',
    location: 'viridian',
    baseCost: 12_000,
    salesPerSecond: 47,
  },
  {
    id: 'deliveryTruck',
    name: 'Delivery Truck',
    plural: 'Delivery Trucks',
    location: 'pewter',
    baseCost: 130_000,
    salesPerSecond: 260,
  },
  {
    id: 'medicineLab',
    name: 'Medicine Lab',
    plural: 'Medicine Labs',
    location: 'cerulean',
    baseCost: 1_400_000,
    salesPerSecond: 1_400,
  },
  {
    id: 'trader',
    name: 'Trader',
    plural: 'Traders',
    location: 'vermilion',
    baseCost: 20_000_000,
    salesPerSecond: 7_800,
  },
  {
    id: 'factory',
    name: 'Factory',
    plural: 'Factories',
    location: 'lavender',
    baseCost: 330_000_000,
    salesPerSecond: 44_000,
  },
  {
    id: 'tmPlant',
    name: 'TM Plant',
    plural: 'TM Plants',
    location: 'celadon',
    baseCost: 1_500_000_000,
    salesPerSecond: 200_000,
  },
  {
    id: 'berryFarm',
    name: 'Berry Farm',
    plural: 'Berry Farms',
    location: 'fuchsia',
    baseCost: 20_000_000_000,
    salesPerSecond: 1_600_000,
  },
  {
    id: 'regionalOffice',
    name: 'Regional Office',
    plural: 'Regional Offices',
    location: 'saffron',
    baseCost: 150_000_000_000,
    salesPerSecond: 10_000_000,
  },
  {
    id: 'researchLab',
    name: 'Research Lab',
    plural: 'Research Labs',
    location: 'cinnabar',
    baseCost: 1_300_000_000_000,
    salesPerSecond: 65_000_000,
  },
  {
    id: 'stadium',
    name: 'Stadium',
    plural: 'Stadiums',
    location: 'indigoPlateau',
    baseCost: 10_000_000_000_000,
    salesPerSecond: 430_000_000,
  },
]

export function nextLockedProducer(martsOwned: number): Producer | undefined {
  return PRODUCERS.find((producer) => !isLocationOpen(producer.location, martsOwned))
}

const PRODUCER_BY_ID = new Map(PRODUCERS.map((producer) => [producer.id, producer]))

export function producerById(producerId: ProducerId): Producer {
  return PRODUCER_BY_ID.get(producerId)!
}
