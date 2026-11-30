const POKEMON_SPRITE_BASE =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon'

/** PokeAPI's front sprite for a National Pokédex number. */
export function pokemonSpriteUrl(dexNumber: number): string {
  return `${POKEMON_SPRITE_BASE}/${dexNumber}.png`
}
