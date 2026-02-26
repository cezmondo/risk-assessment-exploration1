/**
 * Types for Projected Net Worth detail (plan §12).
 */

export type MilestoneCategory = 'financial_goal' | 'life_event'

export type FinancialGoalType =
  | 'buy_home'
  | 'buy_car'
  | 'pay_off_debt'
  | 'fund_college'
  | 'home_renovation'
  | 'major_vacation'
  | 'emergency_fund'
  | 'custom_goal'

export type LifeEventType =
  | 'have_child'
  | 'get_married'
  | 'start_business'
  | 'career_change'
  | 'custom_event'

export interface MilestoneBase {
  id: string
  name: string
  targetAge: number
  category: MilestoneCategory
  type: FinancialGoalType | LifeEventType
}

export interface Milestone extends MilestoneBase {
  oneTimeCost?: number
  recurringCost?: number
  recurringYears?: number
  addsAssetValue?: boolean
  assetValue?: number
  /** For debt payoff: removes liability (improves NW) at target */
  reducesLiability?: boolean
}

export interface ScenarioAssumptions {
  retirementAge: number
  longevityAge: number
  rateOfReturn: number
  inflationRate: number
  spendingRateRetirement: number
  monthlyContribution: number
  monthlyRetirementIncome: number
}

export interface Scenario {
  id: string
  name: string
  isBaseline?: boolean
  assumptions: ScenarioAssumptions
  milestones: Milestone[]
}

export type StressTestType = 'market_crash' | 'job_loss' | 'early_retirement'

export interface StressTest {
  type: StressTestType
  atAge?: number
}

export interface ProjectionPoint {
  age: number
  netWorth: number
}
