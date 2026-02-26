/**
 * Milestone templates for Add Milestone flow. Plan §12.2.2
 */
import type { FinancialGoalType, LifeEventType } from './types'

export interface MilestoneTemplate {
  id: FinancialGoalType | LifeEventType
  label: string
  category: 'financial_goal' | 'life_event'
  fields: ('oneTimeCost' | 'recurringCost' | 'recurringYears' | 'assetValue' | 'addsAsset')[]
}

export const FINANCIAL_GOAL_TEMPLATES: MilestoneTemplate[] = [
  { id: 'buy_home', label: 'Buy a home', category: 'financial_goal', fields: ['oneTimeCost', 'addsAsset', 'assetValue'] },
  { id: 'buy_car', label: 'Buy a car', category: 'financial_goal', fields: ['oneTimeCost', 'addsAsset'] },
  { id: 'pay_off_debt', label: 'Pay off debt early', category: 'financial_goal', fields: ['oneTimeCost'] },
  { id: 'fund_college', label: 'Fund college education', category: 'financial_goal', fields: ['oneTimeCost', 'recurringCost', 'recurringYears'] },
  { id: 'home_renovation', label: 'Home renovation', category: 'financial_goal', fields: ['oneTimeCost', 'addsAsset', 'assetValue'] },
  { id: 'major_vacation', label: 'Major vacation / travel', category: 'financial_goal', fields: ['oneTimeCost'] },
  { id: 'emergency_fund', label: 'Build emergency fund', category: 'financial_goal', fields: ['oneTimeCost'] },
  { id: 'custom_goal', label: 'Custom goal', category: 'financial_goal', fields: ['oneTimeCost', 'recurringCost', 'recurringYears', 'addsAsset', 'assetValue'] },
]

export const LIFE_EVENT_TEMPLATES: MilestoneTemplate[] = [
  { id: 'have_child', label: 'Have a child', category: 'life_event', fields: ['oneTimeCost', 'recurringCost', 'recurringYears'] },
  { id: 'get_married', label: 'Get married', category: 'life_event', fields: ['oneTimeCost'] },
  { id: 'start_business', label: 'Start a business', category: 'life_event', fields: ['oneTimeCost', 'recurringCost', 'recurringYears'] },
  { id: 'career_change', label: 'Career change / sabbatical', category: 'life_event', fields: ['oneTimeCost', 'recurringCost', 'recurringYears'] },
  { id: 'custom_event', label: 'Custom event', category: 'life_event', fields: ['oneTimeCost', 'recurringCost', 'recurringYears'] },
]

export function getTemplate(id: string): MilestoneTemplate | undefined {
  return [...FINANCIAL_GOAL_TEMPLATES, ...LIFE_EVENT_TEMPLATES].find((t) => t.id === id)
}
