// Labels and colors for the 3 core risk dimensions (pie chart and UI)

export type RiskDimensionKey = 'behavioralTolerance' | 'abilityToTakeRisk' | 'needToTakeRisk'

export const DIMENSION_ORDER: RiskDimensionKey[] = [
  'behavioralTolerance',
  'abilityToTakeRisk',
  'needToTakeRisk',
]

export const DIMENSION_LABELS: Record<RiskDimensionKey, string> = {
  behavioralTolerance: 'Behavioral tolerance',
  abilityToTakeRisk: 'Ability to take risk',
  needToTakeRisk: 'Need to take risk',
}

export const DIMENSION_COLORS: Record<RiskDimensionKey, string> = {
  behavioralTolerance: '#0d1f3c',  // navy
  abilityToTakeRisk: '#00b09b',    // teal
  needToTakeRisk: '#f5a623',       // gold
}
