import { isLocationOpen } from './locations'

export type LeagueTrainerId = 'lorelei' | 'bruno' | 'agatha' | 'lance' | 'champion'

export interface LeagueTrainer {
  id: LeagueTrainerId
  name: string
  title: string
  requiredIncome: number
  challengeCost: number
  /** Their signature Pokémon, shown in place of trainer art. */
  ace: { name: string; dexNumber: number }
}

/** Fought in order once Indigo Plateau opens. */
export const LEAGUE: LeagueTrainer[] = [
  {
    id: 'lorelei',
    name: 'Lorelei',
    ace: { name: 'Lapras', dexNumber: 131 },
    title: 'Elite Four · Ice',
    requiredIncome: 100e9,
    challengeCost: 20e12,
  },
  {
    id: 'bruno',
    name: 'Bruno',
    ace: { name: 'Machamp', dexNumber: 68 },
    title: 'Elite Four · Fighting',
    requiredIncome: 200e9,
    challengeCost: 50e12,
  },
  {
    id: 'agatha',
    name: 'Agatha',
    ace: { name: 'Gengar', dexNumber: 94 },
    title: 'Elite Four · Ghost',
    requiredIncome: 300e9,
    challengeCost: 100e12,
  },
  {
    id: 'lance',
    name: 'Lance',
    ace: { name: 'Dragonite', dexNumber: 149 },
    title: 'Elite Four · Dragon',
    requiredIncome: 400e9,
    challengeCost: 200e12,
  },
  {
    id: 'champion',
    name: 'Champion',
    ace: { name: 'Pidgeot', dexNumber: 18 },
    title: 'Your rival',
    requiredIncome: 500e9,
    challengeCost: 400e12,
  },
]

export function leagueStarted(martsOwned: number): boolean {
  return isLocationOpen('indigoPlateau', martsOwned)
}

/** The trainer to beat next, or undefined before the League starts and after the Champion. */
export function nextTrainer(martsOwned: number, leagueWins: number): LeagueTrainer | undefined {
  return leagueStarted(martsOwned) ? LEAGUE[leagueWins] : undefined
}
