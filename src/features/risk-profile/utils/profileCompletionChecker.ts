import type { CompletionDepth, RiskProfile } from '../../../types/riskProfile'

export function getCompletionPercent(depth: CompletionDepth): 0 | 40 | 70 | 100 {
  switch (depth) {
    case 'core': return 40
    case 'refined': return 70
    case 'full': return 100
    default: return 0
  }
}

export function canPersonalizeAdvice(profile: RiskProfile | null): boolean {
  return profile?.compliance.personalizedAdviceUnlocked === true
}

export function isProfileStale(profile: RiskProfile | null): boolean {
  if (!profile) return false
  const updatedAt = new Date(profile.lastUpdatedAt)
  const twelveMonthsAgo = new Date()
  twelveMonthsAgo.setFullYear(twelveMonthsAgo.getFullYear() - 1)
  return updatedAt < twelveMonthsAgo
}
