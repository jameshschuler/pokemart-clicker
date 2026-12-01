import { describe, expect, it } from 'vitest'
import { LEAGUE, nextTrainer } from './league'
import { LOCATIONS } from './locations'

describe('LEAGUE', () => {
  it('needs more income and costs more with each battle', () => {
    for (let index = 1; index < LEAGUE.length; index++) {
      expect(LEAGUE[index].requiredIncome).toBeGreaterThan(LEAGUE[index - 1].requiredIncome)
      expect(LEAGUE[index].challengeCost).toBeGreaterThan(LEAGUE[index - 1].challengeCost)
    }
  })

  it('ends with the Champion', () => {
    expect(LEAGUE.at(-1)?.id).toBe('champion')
  })
})

describe('nextTrainer', () => {
  const allOpen = LOCATIONS.length

  it.each([
    [allOpen - 1, 0, undefined],
    [allOpen, 0, 'lorelei'],
    [allOpen, 3, 'lance'],
    [allOpen, 4, 'champion'],
    [allOpen, 5, undefined],
  ])('with %i locations open and %i wins is %s', (martsOwned, leagueWins, expected) => {
    expect(nextTrainer(martsOwned, leagueWins)?.id).toBe(expected)
  })
})

describe('Champion', () => {
  it('shows all three final starters', () => {
    expect(LEAGUE.at(-1)?.aces.map((ace) => ace.name)).toEqual([
      'Venusaur',
      'Charizard',
      'Blastoise',
    ])
  })
})
