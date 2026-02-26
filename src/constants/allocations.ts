import type { PieAllocation } from '../types/riskProfile'

// Illustrative values only. Production values to be defined with investment team.
export interface AllocationBand {
  score: number
  allocation: PieAllocation
}

export const ALLOCATION_BANDS: AllocationBand[] = [
  { score: 6,  allocation: { equities: 25, bonds: 55, alternatives: 15, cash: 5 } },
  { score: 10, allocation: { equities: 35, bonds: 45, alternatives: 15, cash: 5 } },
  { score: 11, allocation: { equities: 45, bonds: 35, alternatives: 15, cash: 5 } },
  { score: 15, allocation: { equities: 55, bonds: 30, alternatives: 10, cash: 5 } },
  { score: 16, allocation: { equities: 65, bonds: 20, alternatives: 10, cash: 5 } },
  { score: 20, allocation: { equities: 75, bonds: 15, alternatives: 8,  cash: 2 } },
  { score: 21, allocation: { equities: 80, bonds: 10, alternatives: 8,  cash: 2 } },
  { score: 24, allocation: { equities: 85, bonds: 5,  alternatives: 8,  cash: 2 } },
]

// Default neutral allocation shown before any answers
export const DEFAULT_ALLOCATION: PieAllocation = {
  equities: 50,
  bonds: 35,
  alternatives: 10,
  cash: 5,
}

// Pie slice colors per M1 brand palette
export const SLICE_COLORS: Record<keyof PieAllocation, string> = {
  equities: '#0d1f3c',     // navy
  bonds: '#00b09b',        // teal
  alternatives: '#f5a623', // gold
  cash: '#d1d5db',         // light grey
}

export const SLICE_LABELS: Record<keyof PieAllocation, string> = {
  equities: 'Equities',
  bonds: 'Bonds',
  alternatives: 'Alternatives',
  cash: 'Cash',
}

export const SLICE_ORDER: (keyof PieAllocation)[] = [
  'equities',
  'bonds',
  'alternatives',
  'cash',
]
