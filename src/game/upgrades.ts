import { isLocationOpen, type LocationId } from './locations'

export type RegisterUpgradeId =
  | 'registerUpgrade1'
  | 'registerUpgrade2'
  | 'registerUpgrade3'
  | 'registerUpgrade4'
  | 'registerUpgrade5'
  | 'registerUpgrade6'
  | 'registerUpgrade7'
  | 'registerUpgrade8'
  | 'registerUpgrade9'
  | 'registerUpgrade10'
  | 'registerUpgrade11'
  | 'registerUpgrade12'
  | 'registerUpgrade13'
  | 'registerUpgrade14'
  | 'registerUpgrade15'
  | 'registerUpgrade16'
  | 'registerUpgrade17'

export interface RegisterUpgrade {
  id: RegisterUpgradeId
  name: string
  /** The location whose opening puts it on offer. */
  location: LocationId
  cost: number
}

export const REGISTER_UPGRADES: RegisterUpgrade[] = [
  {
    id: 'registerUpgrade1',
    name: 'Register Upgrade 1',
    location: 'pallet',
    cost: 250,
  },
  {
    id: 'registerUpgrade2',
    name: 'Register Upgrade 2',
    location: 'viridian',
    cost: 1_000,
  },
  {
    id: 'registerUpgrade3',
    name: 'Register Upgrade 3',
    location: 'viridian',
    cost: 3_000,
  },
  {
    id: 'registerUpgrade4',
    name: 'Register Upgrade 4',
    location: 'pewter',
    cost: 25_000,
  },
  {
    id: 'registerUpgrade5',
    name: 'Register Upgrade 5',
    location: 'pewter',
    cost: 40_000,
  },
  {
    id: 'registerUpgrade6',
    name: 'Register Upgrade 6',
    location: 'cerulean',
    cost: 600_000,
  },
  {
    id: 'registerUpgrade7',
    name: 'Register Upgrade 7',
    location: 'vermilion',
    cost: 15e6,
  },
  {
    id: 'registerUpgrade8',
    name: 'Register Upgrade 8',
    location: 'lavender',
    cost: 100e6,
  },
  {
    id: 'registerUpgrade9',
    name: 'Register Upgrade 9',
    location: 'lavender',
    cost: 150e6,
  },
  {
    id: 'registerUpgrade10',
    name: 'Register Upgrade 10',
    location: 'celadon',
    cost: 400e6,
  },
  {
    id: 'registerUpgrade11',
    name: 'Register Upgrade 11',
    location: 'celadon',
    cost: 600e6,
  },
  {
    id: 'registerUpgrade12',
    name: 'Register Upgrade 12',
    location: 'fuchsia',
    cost: 25e9,
  },
  {
    id: 'registerUpgrade13',
    name: 'Register Upgrade 13',
    location: 'saffron',
    cost: 200e9,
  },
  {
    id: 'registerUpgrade14',
    name: 'Register Upgrade 14',
    location: 'saffron',
    cost: 300e9,
  },
  {
    id: 'registerUpgrade15',
    name: 'Register Upgrade 15',
    location: 'saffron',
    cost: 450e9,
  },
  {
    id: 'registerUpgrade16',
    name: 'Register Upgrade 16',
    location: 'cinnabar',
    cost: 1.5e12,
  },
  {
    id: 'registerUpgrade17',
    name: 'Register Upgrade 17',
    location: 'indigoPlateau',
    cost: 10e12,
  },
]

/** Upgrades whose location is open, owned or not, in cost order. */
export function unlockedRegisterUpgrades(martsOwned: number): RegisterUpgrade[] {
  return REGISTER_UPGRADES.filter((upgrade) => isLocationOpen(upgrade.location, martsOwned))
}

/** Upgrades on offer: every one from an open location not owned yet, cheapest first. */
export function availableRegisterUpgrades(
  owned: RegisterUpgradeId[],
  martsOwned: number,
): RegisterUpgrade[] {
  const ownedIds = new Set(owned)

  return unlockedRegisterUpgrades(martsOwned).filter((upgrade) => !ownedIds.has(upgrade.id))
}
