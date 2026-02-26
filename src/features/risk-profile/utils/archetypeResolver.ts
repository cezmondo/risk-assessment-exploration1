import type { ArchetypeId } from '../../../types/riskProfile'

// Boundary rule: lower archetype wins at exact boundary scores (10, 15, 20)
export function resolveArchetype(totalScore: number): ArchetypeId {
  if (totalScore <= 10) return 'steady_protector'
  if (totalScore <= 15) return 'balanced_optimizer'
  if (totalScore <= 20) return 'growth_seeker'
  return 'strategic_maximizer'
}

// Flag if score is within 2 points of a boundary
export function isNearBoundary(totalScore: number): boolean {
  const boundaries = [10, 15, 20]
  return boundaries.some((b) => Math.abs(totalScore - b) <= 2)
}
