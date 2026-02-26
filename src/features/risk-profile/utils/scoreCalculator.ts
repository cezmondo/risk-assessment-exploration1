import type { Question, SessionAnswer, DimensionScores } from '../../../types/riskProfile'

export interface ScoreInput {
  questionId: string
  score: number
  dimension: Question['dimension']
}

export function calculateScores(
  questions: Question[],
  answers: Record<string, SessionAnswer>,
): DimensionScores {
  let behavioralTolerance = 0
  let abilityToTakeRisk = 0
  let needToTakeRisk = 0

  for (const question of questions) {
    const answer = answers[question.id]
    if (!answer) continue

    if (question.dimension === 'behavioral_tolerance') {
      behavioralTolerance += answer.score
    } else if (question.dimension === 'ability_to_take_risk') {
      abilityToTakeRisk += answer.score
    } else if (question.dimension === 'need_to_take_risk') {
      needToTakeRisk += answer.score
    }
  }

  const total = behavioralTolerance + abilityToTakeRisk + needToTakeRisk

  return { behavioralTolerance, abilityToTakeRisk, needToTakeRisk, total }
}

export function calculateRunningScore(answers: Record<string, SessionAnswer>): number {
  return Object.values(answers).reduce((sum, a) => sum + a.score, 0)
}
