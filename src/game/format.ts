export type NumberStyle = 'short' | 'long'

const SUFFIXES: Record<NumberStyle, string[]> = {
  short: ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc'],
  long: [
    '',
    ' thousand',
    ' million',
    ' billion',
    ' trillion',
    ' quadrillion',
    ' quintillion',
    ' sextillion',
    ' septillion',
    ' octillion',
    ' nonillion',
    ' decillion',
  ],
}

/** Decimals in the long style, like Cookie Clicker's "20.626 billion". */
const LONG_DECIMALS = 3

// Absorbs float error so 1.15 × 100 truncates to 115, not 114.
const TRUNCATE_EPSILON = 1e-9

/**
 * Whole-number money: 999 → "999", 12_345 → "12,345", 1_234_567 → "1.23M" (or "1.234 million" in
 * the long style). Truncates rather than rounds, so 999_999_999 reads "999M", never "1000M".
 */
export function formatMoney(value: number, style: NumberStyle = 'short'): string {
  const whole = Math.floor(value)
  if (whole < 1_000_000) {
    return formatWholeMoney(whole)
  }

  const suffixes = SUFFIXES[style]
  const tier = Math.min(Math.floor(Math.log10(whole) / 3), suffixes.length - 1)
  const scaled = whole / 1000 ** tier
  const decimals = style === 'long' ? LONG_DECIMALS : scaled < 10 ? 2 : scaled < 100 ? 1 : 0
  const factor = 10 ** decimals
  const truncated = Math.floor(scaled * factor + TRUNCATE_EPSILON) / factor

  return `${truncated.toFixed(decimals)}${suffixes[tier]}`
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
export function formatRate(value: number, style: NumberStyle = 'short'): string {
  if (value < 100) {
    return (Math.round(value * 10) / 10).toLocaleString('en-US')
  }

  return formatMoney(value, style)
}
