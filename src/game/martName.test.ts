import { describe, expect, it } from 'vitest'
import { cleanMartName, DEFAULT_MART_NAME, MAX_MART_NAME_LENGTH } from './martName'

describe('cleanMartName', () => {
  it.each([
    ['Cerulean Supply Co.', 'Cerulean Supply Co.'],
    ['  Lavender Goods  ', 'Lavender Goods'],
    ['', DEFAULT_MART_NAME],
    ['   ', DEFAULT_MART_NAME],
    [undefined, DEFAULT_MART_NAME],
    [42, DEFAULT_MART_NAME],
  ])('turns %j into %j', (name, expected) => {
    expect(cleanMartName(name)).toBe(expected)
  })

  it('cuts long names to the limit', () => {
    expect(cleanMartName('M'.repeat(50))).toHaveLength(MAX_MART_NAME_LENGTH)
  })
})
