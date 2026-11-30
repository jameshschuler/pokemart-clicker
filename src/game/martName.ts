export const DEFAULT_MART_NAME = 'Pallet PokéMart'
export const MAX_MART_NAME_LENGTH = 32

/** Trims and shortens a typed or saved name; anything blank or not text becomes the default. */
export function cleanMartName(name: unknown): string {
  const trimmed = typeof name === 'string' ? name.trim().slice(0, MAX_MART_NAME_LENGTH).trim() : ''

  return trimmed || DEFAULT_MART_NAME
}
