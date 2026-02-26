/**
 * Default assumptions for net worth projection (see plan.md §12).
 */
export const DEFAULT_ASSUMPTIONS = {
  rateOfReturn: 0.06,
  inflationRate: 0.025,
  retirementAge: 65,
  longevityAge: 95,
  spendingRateRetirement: 0.04, // 4% withdrawal rate
} as const

export type DefaultAssumptions = typeof DEFAULT_ASSUMPTIONS
