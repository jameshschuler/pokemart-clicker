export type ItemId =
  | 'potion'
  | 'antidote'
  | 'pokeBall'
  | 'paralyzeHeal'
  | 'awakening'
  | 'burnHeal'
  | 'repel'
  | 'escapeRope'
  | 'superPotion'
  | 'iceHeal'
  | 'freshWater'
  | 'sodaPop'
  | 'lemonade'
  | 'xSpeed'
  | 'xSpecial'
  | 'superRepel'
  | 'xAttack'
  | 'xDefend'
  | 'direHit'
  | 'greatBall'
  | 'guardSpec'
  | 'xAccuracy'
  | 'tmRoar'
  | 'tmDig'
  | 'fireStone'
  | 'thunderStone'
  | 'waterStone'
  | 'leafStone'
  | 'revive'
  | 'tmBrickBreak'
  | 'tmSecretPower'
  | 'tmAttract'
  | 'hpUp'
  | 'protein'
  | 'iron'
  | 'calcium'
  | 'zinc'
  | 'carbos'
  | 'fullHeal'
  | 'tmHyperBeam'
  | 'maxRepel'
  | 'hyperPotion'
  | 'ultraBall'
  | 'maxPotion'
  | 'fullRestore'

export type ItemCategory =
  | 'pokeBalls'
  | 'potions'
  | 'statusHeals'
  | 'fieldItems'
  | 'battleItems'
  | 'vitamins'
  | 'drinks'
  | 'evolutionStones'
  | 'tms'

/** Item types in display order. */
export const ITEM_CATEGORIES: { id: ItemCategory; label: string }[] = [
  { id: 'pokeBalls', label: 'Poké Balls' },
  { id: 'potions', label: 'Potions' },
  { id: 'statusHeals', label: 'Status heals' },
  { id: 'fieldItems', label: 'Repels and ropes' },
  { id: 'battleItems', label: 'Battle items' },
  { id: 'vitamins', label: 'Vitamins' },
  { id: 'drinks', label: 'Drinks' },
  { id: 'evolutionStones', label: 'Evolution stones' },
  { id: 'tms', label: 'TMs' },
]

export interface Item {
  id: ItemId
  name: string
  category: ItemCategory
  /** FireRed/LeafGreen shop price. */
  price: number
  /** One-time cost to stock it franchise-wide. Set as each location is built on the franchise model. */
  stockCost?: number
  /** PokeAPI sprite name. TMs share their move type's sprite. */
  sprite: string
}

const SPRITE_BASE = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items'

export function itemSpriteUrl(item: Item): string {
  return `${SPRITE_BASE}/${item.sprite}.png`
}

export const ITEMS: Item[] = [
  {
    id: 'potion',
    name: 'Potion',
    category: 'potions',
    price: 300,
    sprite: 'potion',
  },
  {
    id: 'antidote',
    name: 'Antidote',
    category: 'statusHeals',
    price: 100,
    stockCost: 1_500,
    sprite: 'antidote',
  },
  {
    id: 'pokeBall',
    name: 'Poké Ball',
    category: 'pokeBalls',
    price: 200,
    stockCost: 3_000,
    sprite: 'poke-ball',
  },
  {
    id: 'paralyzeHeal',
    name: 'Paralyze Heal',
    category: 'statusHeals',
    price: 200,
    stockCost: 4_500,
    sprite: 'paralyze-heal',
  },
  {
    id: 'awakening',
    name: 'Awakening',
    category: 'statusHeals',
    price: 250,
    stockCost: 20_000,
    sprite: 'awakening',
  },
  {
    id: 'burnHeal',
    name: 'Burn Heal',
    category: 'statusHeals',
    price: 250,
    stockCost: 30_000,
    sprite: 'burn-heal',
  },
  {
    id: 'repel',
    name: 'Repel',
    category: 'fieldItems',
    price: 350,
    stockCost: 50_000,
    sprite: 'repel',
  },
  {
    id: 'escapeRope',
    name: 'Escape Rope',
    category: 'fieldItems',
    price: 550,
    stockCost: 80_000,
    sprite: 'escape-rope',
  },
  {
    id: 'superPotion',
    name: 'Super Potion',
    category: 'potions',
    price: 700,
    stockCost: 700_000,
    sprite: 'super-potion',
  },
  {
    id: 'iceHeal',
    name: 'Ice Heal',
    category: 'statusHeals',
    price: 250,
    stockCost: 5_000_000,
    sprite: 'ice-heal',
  },
  {
    id: 'freshWater',
    name: 'Fresh Water',
    category: 'drinks',
    price: 200,
    stockCost: 20_000_000,
    sprite: 'fresh-water',
  },
  {
    id: 'sodaPop',
    name: 'Soda Pop',
    category: 'drinks',
    price: 300,
    stockCost: 30_000_000,
    sprite: 'soda-pop',
  },
  {
    id: 'lemonade',
    name: 'Lemonade',
    category: 'drinks',
    price: 350,
    stockCost: 35_000_000,
    sprite: 'lemonade',
  },
  {
    id: 'xSpeed',
    name: 'X Speed',
    category: 'battleItems',
    price: 350,
    stockCost: 35_000_000,
    sprite: 'x-speed',
  },
  {
    id: 'xSpecial',
    name: 'X Special',
    category: 'battleItems',
    price: 350,
    stockCost: 35_000_000,
    sprite: 'x-sp-atk',
  },
  {
    id: 'superRepel',
    name: 'Super Repel',
    category: 'fieldItems',
    price: 500,
    stockCost: 50_000_000,
    sprite: 'super-repel',
  },
  {
    id: 'xAttack',
    name: 'X Attack',
    category: 'battleItems',
    price: 500,
    stockCost: 50_000_000,
    sprite: 'x-attack',
  },
  {
    id: 'xDefend',
    name: 'X Defend',
    category: 'battleItems',
    price: 550,
    stockCost: 55_000_000,
    sprite: 'x-defense',
  },
  {
    id: 'direHit',
    name: 'Dire Hit',
    category: 'battleItems',
    price: 650,
    stockCost: 65_000_000,
    sprite: 'dire-hit',
  },
  {
    id: 'greatBall',
    name: 'Great Ball',
    category: 'pokeBalls',
    price: 600,
    stockCost: 70_000_000,
    sprite: 'great-ball',
  },
  {
    id: 'guardSpec',
    name: 'Guard Spec.',
    category: 'battleItems',
    price: 700,
    stockCost: 70_000_000,
    sprite: 'guard-spec',
  },
  {
    id: 'xAccuracy',
    name: 'X Accuracy',
    category: 'battleItems',
    price: 950,
    stockCost: 95_000_000,
    sprite: 'x-accuracy',
  },
  {
    id: 'tmRoar',
    name: 'TM05 Roar',
    category: 'tms',
    price: 1_000,
    stockCost: 100_000_000,
    sprite: 'tm-normal',
  },
  {
    id: 'tmDig',
    name: 'TM28 Dig',
    category: 'tms',
    price: 2_000,
    stockCost: 200_000_000,
    sprite: 'tm-ground',
  },
  {
    id: 'fireStone',
    name: 'Fire Stone',
    category: 'evolutionStones',
    price: 2_100,
    stockCost: 210_000_000,
    sprite: 'fire-stone',
  },
  {
    id: 'thunderStone',
    name: 'Thunder Stone',
    category: 'evolutionStones',
    price: 2_100,
    stockCost: 210_000_000,
    sprite: 'thunder-stone',
  },
  {
    id: 'waterStone',
    name: 'Water Stone',
    category: 'evolutionStones',
    price: 2_100,
    stockCost: 210_000_000,
    sprite: 'water-stone',
  },
  {
    id: 'leafStone',
    name: 'Leaf Stone',
    category: 'evolutionStones',
    price: 2_100,
    stockCost: 210_000_000,
    sprite: 'leaf-stone',
  },
  {
    id: 'revive',
    name: 'Revive',
    category: 'potions',
    price: 1_500,
    stockCost: 150_000_000,
    sprite: 'revive',
  },
  {
    id: 'tmBrickBreak',
    name: 'TM31 Brick Break',
    category: 'tms',
    price: 3_000,
    stockCost: 300_000_000,
    sprite: 'tm-fighting',
  },
  {
    id: 'tmSecretPower',
    name: 'TM43 Secret Power',
    category: 'tms',
    price: 3_000,
    stockCost: 300_000_000,
    sprite: 'tm-normal',
  },
  {
    id: 'tmAttract',
    name: 'TM45 Attract',
    category: 'tms',
    price: 3_000,
    stockCost: 300_000_000,
    sprite: 'tm-normal',
  },
  {
    id: 'hpUp',
    name: 'HP Up',
    category: 'vitamins',
    price: 9_800,
    stockCost: 980_000_000,
    sprite: 'hp-up',
  },
  {
    id: 'protein',
    name: 'Protein',
    category: 'vitamins',
    price: 9_800,
    stockCost: 980_000_000,
    sprite: 'protein',
  },
  {
    id: 'iron',
    name: 'Iron',
    category: 'vitamins',
    price: 9_800,
    stockCost: 980_000_000,
    sprite: 'iron',
  },
  {
    id: 'calcium',
    name: 'Calcium',
    category: 'vitamins',
    price: 9_800,
    stockCost: 980_000_000,
    sprite: 'calcium',
  },
  {
    id: 'zinc',
    name: 'Zinc',
    category: 'vitamins',
    price: 9_800,
    stockCost: 980_000_000,
    sprite: 'zinc',
  },
  {
    id: 'carbos',
    name: 'Carbos',
    category: 'vitamins',
    price: 9_800,
    stockCost: 980_000_000,
    sprite: 'carbos',
  },
  {
    id: 'fullHeal',
    name: 'Full Heal',
    category: 'statusHeals',
    price: 600,
    stockCost: 3_000_000_000,
    sprite: 'full-heal',
  },
  {
    id: 'tmHyperBeam',
    name: 'TM15 Hyper Beam',
    category: 'tms',
    price: 7_500,
    stockCost: 750_000_000,
    sprite: 'tm-normal',
  },
  {
    id: 'maxRepel',
    name: 'Max Repel',
    category: 'fieldItems',
    price: 700,
    stockCost: 4_000_000_000,
    sprite: 'max-repel',
  },
  {
    id: 'hyperPotion',
    name: 'Hyper Potion',
    category: 'potions',
    price: 1_200,
    stockCost: 60_000_000_000,
    sprite: 'hyper-potion',
  },
  {
    id: 'ultraBall',
    name: 'Ultra Ball',
    category: 'pokeBalls',
    price: 1_200,
    stockCost: 8_000_000_000,
    sprite: 'ultra-ball',
  },
  {
    id: 'maxPotion',
    name: 'Max Potion',
    category: 'potions',
    price: 2_500,
    stockCost: 3_000_000_000_000,
    sprite: 'max-potion',
  },
  {
    id: 'fullRestore',
    name: 'Full Restore',
    category: 'potions',
    price: 3_000,
    stockCost: 4_000_000_000_000,
    sprite: 'full-restore',
  },
]

const ITEM_BY_ID = new Map(ITEMS.map((item) => [item.id, item]))

export function itemById(itemId: ItemId): Item {
  const item = ITEM_BY_ID.get(itemId)
  if (!item) {
    throw new Error(`Unknown item: ${itemId}`)
  }

  return item
}
