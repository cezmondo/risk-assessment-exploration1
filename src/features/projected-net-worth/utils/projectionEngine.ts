/**
 * Projection model: from current net worth, apply contributions + growth until retirement,
 * then draw down at spending rate offset by retirement income.
 * Supports milestones (one-time/recurring outflows, asset-add backs) and stress tests.
 * See plan.md §12 Projection Model Logic.
 */

import type { Milestone, ScenarioAssumptions, StressTest } from '../types'
import type { ProjectionPoint } from '../types'

export interface ProjectionInputs {
  currentNetWorth: number
  currentAge: number
  monthlyContribution: number
  retirementAge: number
  longevityAge: number
  rateOfReturn: number
  spendingRateRetirement: number
  monthlyRetirementIncome: number
}

// Re-export for callers that only need simple projection
export type { ProjectionPoint }

/**
 * Simple projection (home module): no milestones, no stress.
 */
export function computeProjection(inputs: ProjectionInputs): ProjectionPoint[] {
  return computeProjectionWithOptions({
    currentNetWorth: inputs.currentNetWorth,
    currentAge: inputs.currentAge,
    retirementAge: inputs.retirementAge,
    longevityAge: inputs.longevityAge,
    rateOfReturn: inputs.rateOfReturn,
    inflationRate: 0.025,
    spendingRateRetirement: inputs.spendingRateRetirement,
    monthlyContribution: inputs.monthlyContribution,
    monthlyRetirementIncome: inputs.monthlyRetirementIncome,
    milestones: [],
    stressTest: null,
  })
}

export interface ProjectionOptions extends ScenarioAssumptions {
  currentNetWorth: number
  currentAge: number
  milestones: Milestone[]
  stressTest: StressTest | null
}

/**
 * Full projection: applies milestones at target ages and optional stress test.
 * - At each milestone targetAge: subtract oneTimeCost; subtract recurringCost for recurringYears;
 *   if addsAssetValue, add assetValue to NW (and it grows thereafter).
 * - Stress: market_crash = 30% drop at atAge; job_loss = half contribution at atAge; early_retirement = retirementAge - 5.
 */
export function computeProjectionWithOptions(options: ProjectionOptions): ProjectionPoint[] {
  const {
    currentNetWorth,
    currentAge,
    retirementAge,
    longevityAge,
    rateOfReturn,
    spendingRateRetirement,
    monthlyContribution,
    monthlyRetirementIncome,
    milestones,
    stressTest,
  } = options

  const effectiveRetirementAge =
    stressTest?.type === 'early_retirement' ? Math.max(currentAge, retirementAge - 5) : retirementAge
  const annualContribution = monthlyContribution * 12
  const annualRetirementIncome = monthlyRetirementIncome * 12

  const points: ProjectionPoint[] = []
  let nw = currentNetWorth
  const ageStart = currentAge
  const ageEnd = longevityAge

  for (let age = ageStart; age <= ageEnd; age++) {
    // 1) Growth
    nw = nw * (1 + rateOfReturn)

    // 2) Contribution (pre-retirement) or drawdown (retirement)
    if (age < effectiveRetirementAge) {
      const contribution =
        stressTest?.type === 'job_loss' && stressTest.atAge === age ? annualContribution * 0.5 : annualContribution
      nw += contribution
    } else {
      const annualDrawdown = nw * spendingRateRetirement - annualRetirementIncome
      nw -= Math.max(0, annualDrawdown)
    }

    // 3) Milestones at this age
    for (const m of milestones) {
      if (m.targetAge !== age) continue
      if (m.oneTimeCost != null && m.oneTimeCost > 0) nw -= m.oneTimeCost
      if (m.addsAssetValue && m.assetValue != null) nw += m.assetValue
    }
    // Recurring: for years after targetAge, subtract recurringCost
    for (const m of milestones) {
      if (m.recurringCost == null || m.recurringYears == null) continue
      const start = m.targetAge
      const end = start + m.recurringYears
      if (age >= start && age < end) nw -= m.recurringCost
    }

    // 4) Stress: market crash at this age
    if (stressTest?.type === 'market_crash' && stressTest.atAge === age) {
      nw = nw * 0.7
    }

    points.push({ age, netWorth: Math.round(Math.max(0, nw)) })
  }

  return points
}
