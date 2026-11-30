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
  description: string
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
    description: 'Restores 20 HP. Every trainer leaving Pallet needs a few.',
    price: 300,
    sprite: 'potion',
  },
  {
    id: 'antidote',
    name: 'Antidote',
    category: 'statusHeals',
    description: 'Cures poison. Viridian Forest is crawling with Weedle.',
    price: 100,
    stockCost: 1_500,
    sprite: 'antidote',
  },
  {
    id: 'pokeBall',
    name: 'Poké Ball',
    category: 'pokeBalls',
    description: 'The classic. Rookies buy them by the dozen.',
    price: 200,
    stockCost: 3_000,
    sprite: 'poke-ball',
  },
  {
    id: 'paralyzeHeal',
    name: 'Paralyze Heal',
    category: 'statusHeals',
    description: 'Cures paralysis. Pikachu fans buy these in bulk.',
    price: 200,
    stockCost: 4_500,
    sprite: 'paralyze-heal',
  },
  {
    id: 'awakening',
    name: 'Awakening',
    category: 'statusHeals',
    description: 'Wakes a sleeping Pokémon. Jigglypuff is a menace.',
    price: 250,
    stockCost: 20_000,
    sprite: 'awakening',
  },
  {
    id: 'burnHeal',
    name: 'Burn Heal',
    category: 'statusHeals',
    description: 'Cures a burn. Popular with anyone training near Charmander.',
    price: 250,
    stockCost: 30_000,
    sprite: 'burn-heal',
  },
  {
    id: 'repel',
    name: 'Repel',
    category: 'fieldItems',
    description: 'Keeps the Zubat away in Mt. Moon. Mostly.',
    price: 350,
    stockCost: 50_000,
    sprite: 'repel',
  },
  {
    id: 'escapeRope',
    name: 'Escape Rope',
    category: 'fieldItems',
    description: 'For anyone lost in a cave. Which is everyone.',
    price: 550,
    stockCost: 80_000,
    sprite: 'escape-rope',
  },
  {
    id: 'superPotion',
    name: 'Super Potion',
    category: 'potions',
    description: 'Restores 50 HP. Gym challengers stock up before Misty.',
    price: 700,
    stockCost: 700_000,
    sprite: 'super-potion',
  },
  {
    id: 'iceHeal',
    name: 'Ice Heal',
    category: 'statusHeals',
    description: 'Thaws a frozen Pokémon. Seafoam Islands regulars keep a few.',
    price: 250,
    stockCost: 5_000_000,
    sprite: 'ice-heal',
  },
  {
    id: 'freshWater',
    name: 'Fresh Water',
    category: 'drinks',
    description: 'Restores 50 HP. The rooftop vending machine sells out on hot days.',
    price: 200,
    stockCost: 20_000_000,
    sprite: 'fresh-water',
  },
  {
    id: 'sodaPop',
    name: 'Soda Pop',
    category: 'drinks',
    description: 'Restores 60 HP. Fizzy, and the machine sometimes drops a second can.',
    price: 300,
    stockCost: 30_000_000,
    sprite: 'soda-pop',
  },
  {
    id: 'lemonade',
    name: 'Lemonade',
    category: 'drinks',
    description: 'Restores 80 HP. The priciest drink on the roof, and the one to trade a guard.',
    price: 350,
    stockCost: 35_000_000,
    sprite: 'lemonade',
  },
  {
    id: 'xSpeed',
    name: 'X Speed',
    category: 'battleItems',
    description: 'Raises Speed for one battle. Outrun anything for a few turns.',
    price: 350,
    stockCost: 35_000_000,
    sprite: 'x-speed',
  },
  {
    id: 'xSpecial',
    name: 'X Special',
    category: 'battleItems',
    description: 'Raises Special for one battle. Psychic types love it.',
    price: 350,
    stockCost: 35_000_000,
    sprite: 'x-sp-atk',
  },
  {
    id: 'superRepel',
    name: 'Super Repel',
    category: 'fieldItems',
    description: 'Lasts longer. Rock Tunnel is dark and very long.',
    price: 500,
    stockCost: 50_000_000,
    sprite: 'super-repel',
  },
  {
    id: 'xAttack',
    name: 'X Attack',
    category: 'battleItems',
    description: 'Raises Attack for one battle. Trainers buy them by the handful before a Gym.',
    price: 500,
    stockCost: 50_000_000,
    sprite: 'x-attack',
  },
  {
    id: 'xDefend',
    name: 'X Defend',
    category: 'battleItems',
    description: 'Raises Defense for one battle. Popular before Brock and his Onix.',
    price: 550,
    stockCost: 55_000_000,
    sprite: 'x-defense',
  },
  {
    id: 'direHit',
    name: 'Dire Hit',
    category: 'battleItems',
    description: 'Raises the critical-hit ratio for one battle.',
    price: 650,
    stockCost: 65_000_000,
    sprite: 'dire-hit',
  },
  {
    id: 'greatBall',
    name: 'Great Ball',
    category: 'pokeBalls',
    description: 'Better catch rate. Worth it once the wild Pokémon get tougher.',
    price: 600,
    stockCost: 70_000_000,
    sprite: 'great-ball',
  },
  {
    id: 'guardSpec',
    name: 'Guard Spec.',
    category: 'battleItems',
    description: 'Stops stat drops for five turns. Mist in a bottle.',
    price: 700,
    stockCost: 70_000_000,
    sprite: 'guard-spec',
  },
  {
    id: 'xAccuracy',
    name: 'X Accuracy',
    category: 'battleItems',
    description: 'Raises accuracy for one battle. Pair it with a one-hit move and pray.',
    price: 950,
    stockCost: 95_000_000,
    sprite: 'x-accuracy',
  },
  {
    id: 'tmRoar',
    name: 'TM05 Roar',
    category: 'tms',
    description: 'Scares off wild Pokémon. Cheapest TM on the counter.',
    price: 1_000,
    stockCost: 100_000_000,
    sprite: 'tm-normal',
  },
  {
    id: 'tmDig',
    name: 'TM28 Dig',
    category: 'tms',
    description: 'Burrow underground, then strike. Also gets you out of caves.',
    price: 2_000,
    stockCost: 200_000_000,
    sprite: 'tm-ground',
  },
  {
    id: 'fireStone',
    name: 'Fire Stone',
    category: 'evolutionStones',
    description: 'Evolves Vulpix, Growlithe and Eevee. Warm to the touch.',
    price: 2_100,
    stockCost: 210_000_000,
    sprite: 'fire-stone',
  },
  {
    id: 'thunderStone',
    name: 'Thunder Stone',
    category: 'evolutionStones',
    description: 'Evolves Pikachu and Eevee. Crackles on the shelf.',
    price: 2_100,
    stockCost: 210_000_000,
    sprite: 'thunder-stone',
  },
  {
    id: 'waterStone',
    name: 'Water Stone',
    category: 'evolutionStones',
    description: 'Evolves Shellder, Staryu, Poliwhirl and Eevee.',
    price: 2_100,
    stockCost: 210_000_000,
    sprite: 'water-stone',
  },
  {
    id: 'leafStone',
    name: 'Leaf Stone',
    category: 'evolutionStones',
    description: 'Evolves Gloom, Weepinbell and Exeggcute.',
    price: 2_100,
    stockCost: 210_000_000,
    sprite: 'leaf-stone',
  },
  {
    id: 'revive',
    name: 'Revive',
    category: 'potions',
    description: 'Brings a fainted Pokémon back. Always the first thing to sell out.',
    price: 1_500,
    stockCost: 150_000_000,
    sprite: 'revive',
  },
  {
    id: 'tmBrickBreak',
    name: 'TM31 Brick Break',
    category: 'tms',
    description: 'Smashes through Reflect and Light Screen.',
    price: 3_000,
    stockCost: 300_000_000,
    sprite: 'tm-fighting',
  },
  {
    id: 'tmSecretPower',
    name: 'TM43 Secret Power',
    category: 'tms',
    description: 'Its side effect changes with where you battle.',
    price: 3_000,
    stockCost: 300_000_000,
    sprite: 'tm-normal',
  },
  {
    id: 'tmAttract',
    name: 'TM45 Attract',
    category: 'tms',
    description: 'Infatuates foes of the opposite gender.',
    price: 3_000,
    stockCost: 300_000_000,
    sprite: 'tm-normal',
  },
  {
    id: 'hpUp',
    name: 'HP Up',
    category: 'vitamins',
    description: 'Raises base HP. Pricey, and serious trainers buy them by the box.',
    price: 9_800,
    stockCost: 980_000_000,
    sprite: 'hp-up',
  },
  {
    id: 'protein',
    name: 'Protein',
    category: 'vitamins',
    description: 'Raises base Attack.',
    price: 9_800,
    stockCost: 980_000_000,
    sprite: 'protein',
  },
  {
    id: 'iron',
    name: 'Iron',
    category: 'vitamins',
    description: 'Raises base Defense.',
    price: 9_800,
    stockCost: 980_000_000,
    sprite: 'iron',
  },
  {
    id: 'calcium',
    name: 'Calcium',
    category: 'vitamins',
    description: 'Raises base Special Attack.',
    price: 9_800,
    stockCost: 980_000_000,
    sprite: 'calcium',
  },
  {
    id: 'zinc',
    name: 'Zinc',
    category: 'vitamins',
    description: 'Raises base Special Defense.',
    price: 9_800,
    stockCost: 980_000_000,
    sprite: 'zinc',
  },
  {
    id: 'carbos',
    name: 'Carbos',
    category: 'vitamins',
    description: 'Raises base Speed.',
    price: 9_800,
    stockCost: 980_000_000,
    sprite: 'carbos',
  },
  {
    id: 'fullHeal',
    name: 'Full Heal',
    category: 'statusHeals',
    description: 'Cures any status at once. Why carry five bottles?',
    price: 600,
    stockCost: 3_000_000_000,
    sprite: 'full-heal',
  },
  {
    id: 'tmHyperBeam',
    name: 'TM15 Hyper Beam',
    category: 'tms',
    description: 'The most powerful move money can buy. Needs a turn to recharge.',
    price: 7_500,
    stockCost: 750_000_000,
    sprite: 'tm-normal',
  },
  {
    id: 'maxRepel',
    name: 'Max Repel',
    category: 'fieldItems',
    description: 'The longest-lasting Repel. Victory Road regulars swear by it.',
    price: 700,
    stockCost: 4_000_000_000,
    sprite: 'max-repel',
  },
  {
    id: 'hyperPotion',
    name: 'Hyper Potion',
    category: 'potions',
    description: 'Restores 200 HP. Silph Co. ships them straight to your shelves.',
    price: 1_200,
    stockCost: 60_000_000_000,
    sprite: 'hyper-potion',
  },
  {
    id: 'ultraBall',
    name: 'Ultra Ball',
    category: 'pokeBalls',
    description: 'The Safari Zone crowd pays anything for a better catch.',
    price: 1_200,
    stockCost: 8_000_000_000,
    sprite: 'ultra-ball',
  },
  {
    id: 'maxPotion',
    name: 'Max Potion',
    category: 'potions',
    description: 'Fully restores HP. The Elite Four does not go easy.',
    price: 2_500,
    stockCost: 3_000_000_000_000,
    sprite: 'max-potion',
  },
  {
    id: 'fullRestore',
    name: 'Full Restore',
    category: 'potions',
    description: 'HP and status in one bottle. The last stop before the Champion.',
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
