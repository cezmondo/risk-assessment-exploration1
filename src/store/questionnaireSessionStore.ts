import { create } from 'zustand'
import { v4 as uuid } from '../utils/uuid'
import type {
  QuestionnaireSession,
  Question,
  SessionAnswer,
  EntryPoint,
  ReturnContext,
  QuestionnaireMode,
  ArchetypeId,
  PieAllocation,
} from '../types/riskProfile'
import { interpolateAllocation } from '../features/risk-profile/utils/allocationInterpolator'
import { projectTrendingArchetype } from '../features/risk-profile/utils/trendingArchetypeProjector'
import { DEFAULT_ALLOCATION } from '../constants/allocations'

const SESSION_KEY = 'm1_questionnaire_session'

function loadSession(): QuestionnaireSession | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const session: QuestionnaireSession = JSON.parse(raw)
    // Discard sessions older than 24h
    const started = new Date(session.startedAt).getTime()
    if (Date.now() - started > 24 * 60 * 60 * 1000) return null
    return session
  } catch {
    return null
  }
}

function persistSession(session: QuestionnaireSession | null): void {
  try {
    if (session) {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(session))
    } else {
      sessionStorage.removeItem(SESSION_KEY)
    }
  } catch {
    // ignore
  }
}

interface QuestionnaireSessionStore {
  session: QuestionnaireSession | null
  savedSession: QuestionnaireSession | null // For "continue where you left off"

  startSession: (opts: {
    entryPoint: EntryPoint
    returnContext: ReturnContext
    mode: QuestionnaireMode
    questions: Question[]
  }) => void

  resumeSession: () => void
  discardSavedSession: () => void
  checkForSavedSession: () => void

  recordAnswer: (questionId: string, answerId: string, score: number) => void
  goBack: () => void
  completeSession: () => void
  abandonSession: () => void
  clearSession: () => void
}

function computeDerivedState(
  session: QuestionnaireSession,
): Pick<QuestionnaireSession, 'runningScore' | 'trendingArchetypeId' | 'currentAllocation' | 'runningDimensionScores'> {
  const { questions, answers } = session
  let runningScore = 0
  let behavioralTolerance = 0
  let abilityToTakeRisk = 0
  let needToTakeRisk = 0

  for (const q of questions) {
    const answer = answers[q.id]
    if (!answer) continue
    runningScore += answer.score
    if (q.dimension === 'behavioral_tolerance') behavioralTolerance += answer.score
    else if (q.dimension === 'ability_to_take_risk') abilityToTakeRisk += answer.score
    else if (q.dimension === 'need_to_take_risk') needToTakeRisk += answer.score
  }

  const answeredCount = Object.keys(answers).length
  const coreQuestionCount = questions.filter(
    (q) =>
      q.dimension === 'behavioral_tolerance' ||
      q.dimension === 'ability_to_take_risk' ||
      q.dimension === 'need_to_take_risk',
  ).length

  const trendingArchetypeId: ArchetypeId | null =
    answeredCount > 0
      ? projectTrendingArchetype(runningScore, answeredCount, coreQuestionCount || questions.length)
      : null

  const currentAllocation: PieAllocation =
    runningScore > 0 ? interpolateAllocation(runningScore) : DEFAULT_ALLOCATION

  return {
    runningScore,
    trendingArchetypeId,
    currentAllocation,
    runningDimensionScores: { behavioralTolerance, abilityToTakeRisk, needToTakeRisk },
  }
}

export const useQuestionnaireSessionStore = create<QuestionnaireSessionStore>((set, get) => ({
  session: null,
  savedSession: null,

  checkForSavedSession: () => {
    const saved = loadSession()
    if (saved && !saved.isComplete) {
      set({ savedSession: saved })
    }
  },

  resumeSession: () => {
    const { savedSession } = get()
    if (savedSession) {
      set({ session: savedSession, savedSession: null })
    }
  },

  discardSavedSession: () => {
    persistSession(null)
    set({ savedSession: null })
  },

  startSession: ({ entryPoint, returnContext, mode, questions }) => {
    const session: QuestionnaireSession = {
      sessionId: uuid(),
      entryPoint,
      returnContext,
      mode,
      questions,
      currentQuestionIndex: 0,
      answers: {},
      runningScore: 0,
      runningDimensionScores: { behavioralTolerance: 0, abilityToTakeRisk: 0, needToTakeRisk: 0 },
      trendingArchetypeId: null,
      currentAllocation: DEFAULT_ALLOCATION,
      isComplete: false,
      startedAt: new Date().toISOString(),
      abandonedAt: null,
    }
    persistSession(session)
    set({ session, savedSession: null })
  },

  recordAnswer: (questionId, answerId, score) => {
    const { session } = get()
    if (!session) return

    const newAnswers = { ...session.answers, [questionId]: { answerId, score } }
    const updatedSession: QuestionnaireSession = {
      ...session,
      answers: newAnswers,
      currentQuestionIndex: Math.min(
        session.currentQuestionIndex + 1,
        session.questions.length - 1,
      ),
    }
    const derived = computeDerivedState(updatedSession)
    const finalSession = { ...updatedSession, ...derived }
    persistSession(finalSession)
    set({ session: finalSession })
  },

  goBack: () => {
    const { session } = get()
    if (!session || session.currentQuestionIndex === 0) return
    const updatedSession = {
      ...session,
      currentQuestionIndex: session.currentQuestionIndex - 1,
    }
    persistSession(updatedSession)
    set({ session: updatedSession })
  },

  completeSession: () => {
    const { session } = get()
    if (!session) return
    const completed = { ...session, isComplete: true }
    persistSession(completed)
    set({ session: completed })
  },

  abandonSession: () => {
    const { session } = get()
    if (!session) return
    const abandoned = { ...session, abandonedAt: new Date().toISOString() }
    persistSession(abandoned)
    set({ session: abandoned })
  },

  clearSession: () => {
    persistSession(null)
    set({ session: null, savedSession: null })
  },
}))
