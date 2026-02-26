// ─── Archetype ───────────────────────────────────────────────────────────────

export type ArchetypeId =
  | 'steady_protector'
  | 'balanced_optimizer'
  | 'growth_seeker'
  | 'strategic_maximizer'

export interface Archetype {
  id: ArchetypeId
  name: string
  emoji: string
  tagline: string
  toleranceLabel: string
  capacityLabel: string
  color: string
  gradient: string
  scoreRange: [number, number]
}

// ─── Questions ───────────────────────────────────────────────────────────────

export type Dimension =
  | 'behavioral_tolerance'
  | 'ability_to_take_risk'
  | 'need_to_take_risk'
  | 'refinement'
  | 'extended'

export interface AnswerOption {
  id: string
  text: string
  score: number
}

export interface Question {
  id: string
  dimension: Dimension
  title: string
  scenario: string
  options: AnswerOption[]
}

// ─── Allocation ───────────────────────────────────────────────────────────────

export interface PieAllocation {
  equities: number
  bonds: number
  alternatives: number
  cash: number
}

// ─── Profile ─────────────────────────────────────────────────────────────────

export type CompletionDepth = 'none' | 'core' | 'refined' | 'full'

export type EntryPoint = 'add-account' | 'chat-ftue' | 'settings-retake'

export type QuestionnaireMode = 'core' | 'refine' | 'update' | 'retake'

export interface RawAnswer {
  questionId: string
  answerId: string
  score: number
  dimension: Dimension
  answeredAt: string
}

export interface DimensionScores {
  behavioralTolerance: number
  abilityToTakeRisk: number
  needToTakeRisk: number
  total: number
}

export interface RiskProfile {
  userId: string
  profileId: string
  profileVersion: number
  archetypeId: ArchetypeId
  archetypeName: string
  previousArchetypeId: ArchetypeId | null
  scores: DimensionScores
  answers: RawAnswer[]
  allocation: PieAllocation
  completionDepth: CompletionDepth
  completionPercent: 0 | 40 | 70 | 100
  coreCompletedAt: string
  refinedCompletedAt?: string
  fullCompletedAt?: string
  lastUpdatedAt: string
  compliance: {
    coreFlowCompleted: boolean
    personalizedAdviceUnlocked: boolean
    consentGivenAt: string
    entryPoint: EntryPoint
  }
  isNearBoundary?: boolean
}

// ─── Session ──────────────────────────────────────────────────────────────────

export interface SessionAnswer {
  answerId: string
  score: number
}

export interface ReturnContext {
  path: string
  accountType?: string
}

export interface QuestionnaireSession {
  sessionId: string
  entryPoint: EntryPoint
  returnContext: ReturnContext
  mode: QuestionnaireMode
  questions: Question[]
  currentQuestionIndex: number
  answers: Record<string, SessionAnswer>
  runningScore: number
  runningDimensionScores: {
    behavioralTolerance: number
    abilityToTakeRisk: number
    needToTakeRisk: number
  }
  trendingArchetypeId: ArchetypeId | null
  currentAllocation: PieAllocation
  isComplete: boolean
  startedAt: string
  abandonedAt: string | null
}

// ─── Attribution Tags ─────────────────────────────────────────────────────────

export interface AttributionTag {
  tagId: string
  label: string
  dimension: Dimension | 'archetype'
  messageId: string
}

// ─── Chat ─────────────────────────────────────────────────────────────────────

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  attributionTags?: AttributionTag[]
  isPostRefinementInsight?: boolean
}

// ─── M1 Intelligence Context ──────────────────────────────────────────────────

export interface IntelligenceProfileContext {
  hasProfile: boolean
  archetypeId: ArchetypeId | null
  completionDepth: CompletionDepth
  scores: Partial<DimensionScores>
  allocation: PieAllocation | null
  signals: {
    riskTolerance: 'low' | 'medium' | 'high' | null
    investmentHorizon: 'short' | 'medium' | 'long' | null
    growthNeed: 'low' | 'medium' | 'high' | null
  }
}
