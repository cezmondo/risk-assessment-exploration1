import type { ArchetypeId } from '../../../types/riskProfile'
import { resolveArchetype } from './archetypeResolver'

const NEUTRAL_SCORE_PER_QUESTION = 2.5

// Given the running score and how many questions remain, project the likely final archetype.
export function projectTrendingArchetype(
  runningScore: number,
  answeredCount: number,
  totalQuestions: number,
): ArchetypeId {
  const remainingCount = totalQuestions - answeredCount
  const projectedTotal = runningScore + remainingCount * NEUTRAL_SCORE_PER_QUESTION
  return resolveArchetype(Math.round(projectedTotal))
}
