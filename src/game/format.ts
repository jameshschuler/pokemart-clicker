const NUMBER_WORDS = [
  '',
  'thousand',
  'million',
  'billion',
  'trillion',
  'quadrillion',
  'quintillion',
  'sextillion',
  'septillion',
  'octillion',
  'nonillion',
  'decillion',
]

/** Decimals once a number gets a word, like Cookie Clicker's "20.626 billion". */
const WORD_DECIMALS = 3

// Absorbs float error so 1.15 × 100 truncates to 115, not 114.
const TRUNCATE_EPSILON = 1e-9

/**
 * Whole-number money: 999 → "999", 12_345 → "12,345", 1_234_567 → "1.234 million". Truncates
 * rather than rounds, so 999_999_999_999 reads "999.999 billion", never "1000.000 billion".
 */
export function formatMoney(value: number): string {
  const whole = Math.floor(value)
  if (whole < 1_000_000) {
    return formatWholeMoney(whole)
  }

  const tier = Math.min(Math.floor(Math.log10(whole) / 3), NUMBER_WORDS.length - 1)
  const factor = 10 ** WORD_DECIMALS
  const truncated = Math.floor((whole / 1000 ** tier) * factor + TRUNCATE_EPSILON) / factor

  return `${truncated.toFixed(WORD_DECIMALS)} ${NUMBER_WORDS[tier]}`
}

/** A price in ₽, rounded up so it never reads below the real cost: 60.75 → "₽61". */
export function formatPrice(cost: number): string {
  return `₽${formatMoney(Math.ceil(cost))}`
}

/** Money with every digit: 1_040_123.9 → "1,040,123". */
export function formatWholeMoney(value: number): string {
  return Math.floor(value).toLocaleString('en-US')
}

/** Play time: 45 → "45s", 754 → "12m 34s", 7_200 → "2h", 7_380 → "2h 3m". */
export function formatDuration(seconds: number): string {
  const whole = Math.floor(seconds)
  const hours = Math.floor(whole / 3600)
  const minutes = Math.floor((whole % 3600) / 60)

  if (hours > 0) {
    return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`
  }

  if (minutes > 0) {
    return `${minutes}m ${whole % 60}s`
  }

  return `${whole}s`
}

/** Multiplier fractions as whole percents: 0.15 → "15%". */
export function formatPercent(fraction: number): string {
  return `${Math.round(fraction * 100)}%`
}

/** Rates keep one decimal while small: 0.1 → "0.1", 34.25 → "34.3", 1_500 → "1,500". */
export function formatRate(value: number): string {
  if (value < 100) {
    return (Math.round(value * 10) / 10).toLocaleString('en-US')
  }

  return formatMoney(value)
}
