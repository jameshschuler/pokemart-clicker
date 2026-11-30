import { describe, expect, it } from 'vitest'
import { pokemonSpriteUrl } from './sprites'

describe('pokemonSpriteUrl', () => {
  it('points at the PokeAPI sprite for a Pokédex number', () => {
    expect(pokemonSpriteUrl(131)).toBe(
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/131.png',
    )
  })
})
