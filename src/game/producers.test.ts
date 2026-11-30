import { describe, expect, it } from 'vitest'
import { PLAYABLE_LOCATIONS } from './locations'
import { nextLockedProducer, PRODUCERS } from './producers'

describe('producer ladder', () => {
  const payback = (index: number) => PRODUCERS[index].baseCost / PRODUCERS[index].salesPerSecond
  const fromEmployee = PRODUCERS.findIndex((producer) => producer.id === 'employee')

  it('costs more and sells more at each step', () => {
    for (let index = 1; index < PRODUCERS.length; index++) {
      expect(PRODUCERS[index].baseCost).toBeGreaterThan(PRODUCERS[index - 1].baseCost)
      expect(PRODUCERS[index].salesPerSecond).toBeGreaterThan(PRODUCERS[index - 1].salesPerSecond)
    }
  })

  it('never pays back faster than the step before it, from the Employee on', () => {
    for (let index = fromEmployee + 1; index < PRODUCERS.length; index++) {
      expect(payback(index)).toBeGreaterThanOrEqual(payback(index - 1))
    }
  })
})

describe('nextLockedProducer', () => {
  it.each([
    [1, 'employee'],
    [2, 'deliveryTruck'],
    [5, 'factory'],
    [6, 'tmPlant'],
    [7, 'berryFarm'],
    [8, 'regionalOffice'],
    [9, 'researchLab'],
    [10, 'stadium'],
  ])('with %i locations open is %s', (martsOwned, expected) => {
    expect(nextLockedProducer(martsOwned)?.id).toBe(expected)
  })

  it('is nothing once every producer is unlocked', () => {
    expect(nextLockedProducer(PLAYABLE_LOCATIONS)).toBeUndefined()
  })
})
