import { isLocationOpen } from './locations'

export type LeagueTrainerId = 'lorelei' | 'bruno' | 'agatha' | 'lance' | 'champion'

export interface LeagueTrainer {
  id: LeagueTrainerId
  name: string
  title: string
  requiredIncome: number
  challengeCost: number
  /** Their signature Pokémon, shown in place of trainer art. */
  aces: { name: string; dexNumber: number }[]
}

/** Fought in order once Indigo Plateau opens. */
export const LEAGUE: LeagueTrainer[] = [
  {
    id: 'lorelei',
    name: 'Lorelei',
    aces: [{ name: 'Lapras', dexNumber: 131 }],
    title: 'Elite Four · Ice',
    requiredIncome: 600e9,
    challengeCost: 150e12,
  },
  {
    id: 'bruno',
    name: 'Bruno',
    aces: [{ name: 'Machamp', dexNumber: 68 }],
    title: 'Elite Four · Fighting',
    requiredIncome: 800e9,
    challengeCost: 200e12,
  },
  {
    id: 'agatha',
    name: 'Agatha',
    aces: [{ name: 'Gengar', dexNumber: 94 }],
    title: 'Elite Four · Ghost',
    requiredIncome: 2e12,
    challengeCost: 600e12,
  },
  {
    id: 'lance',
    name: 'Lance',
    aces: [{ name: 'Dragonite', dexNumber: 149 }],
    title: 'Elite Four · Dragon',
    requiredIncome: 2.5e12,
    challengeCost: 1.5e15,
  },
  {
    id: 'champion',
    name: 'Champion',
    // The rival's starter depends on yours, so the Champion shows all three.
    aces: [
      { name: 'Venusaur', dexNumber: 3 },
      { name: 'Charizard', dexNumber: 6 },
      { name: 'Blastoise', dexNumber: 9 },
    ],
    title: 'Your rival',
    requiredIncome: 3e12,
    challengeCost: 2.5e15,
  },
]

export function leagueStarted(martsOwned: number): boolean {
  return isLocationOpen('indigoPlateau', martsOwned)
}

/** The trainer to beat next, or undefined before the League starts and after the Champion. */
export function nextTrainer(martsOwned: number, leagueWins: number): LeagueTrainer | undefined {
  return leagueStarted(martsOwned) ? LEAGUE[leagueWins] : undefined
}
