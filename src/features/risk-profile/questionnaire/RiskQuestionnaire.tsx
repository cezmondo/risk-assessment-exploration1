// src/features/risk-profile/questionnaire/RiskQuestionnaire.tsx

import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useQuestionnaireSessionStore } from '../../../store/questionnaireSessionStore'
import { CORE_QUESTIONS, REFINE_QUESTIONS, getUpdateQuestions } from '../../../constants/questions'
import { QuestionLayout } from './QuestionLayout'
import { QuestionPanel } from './QuestionPanel'
import { RightPanel } from './RightPanel'
import { ContinuePrompt } from './ContinuePrompt'
import type { EntryPoint, QuestionnaireMode, ReturnContext } from '../../../types/riskProfile'

export function RiskQuestionnaire() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const {
    session,
    savedSession,
    checkForSavedSession,
    startSession,
    resumeSession,
    discardSavedSession,
    recordAnswer,
    goBack,
    completeSession,
  } = useQuestionnaireSessionStore()

  const entryPoint = (searchParams.get('entryPoint') ?? 'add-account') as EntryPoint
  const returnTo = searchParams.get('returnTo') ?? '/home'
  const accountType = searchParams.get('accountType') ?? undefined
  const mode = (searchParams.get('mode') ?? 'core') as QuestionnaireMode

  const returnContext: ReturnContext = { path: returnTo, accountType }

  const questionsForMode = (() => {
    switch (mode) {
      case 'refine': return REFINE_QUESTIONS
      case 'update': return getUpdateQuestions()
      default: return CORE_QUESTIONS
    }
  })()

  useEffect(() => {
    checkForSavedSession()
  }, [checkForSavedSession])

  useEffect(() => {
    if (!session && !savedSession) {
      startSession({ entryPoint, returnContext, mode, questions: questionsForMode })
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  if (savedSession && !session) {
    return (
      <ContinuePrompt
        questionIndex={savedSession.currentQuestionIndex}
        totalQuestions={savedSession.questions.length}
        onContinue={resumeSession}
        onStartOver={() => {
          discardSavedSession()
          startSession({ entryPoint, returnContext, mode, questions: questionsForMode })
        }}
      />
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-card">
        <div className="w-8 h-8 border-2 border-teal border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const { questions, currentQuestionIndex, answers, runningScore } = session

  const handleAnswer = (questionId: string, answerId: string, score: number) => {
    recordAnswer(questionId, answerId, score)
  }

  const handleNext = () => {
    const isLast = currentQuestionIndex === questions.length - 1
    const currentQ = questions[currentQuestionIndex]
    const hasAnswer = currentQ && answers[currentQ.id]

    if (!hasAnswer) return

    if (isLast) {
      completeSession()
      navigate('/risk-profile/reveal')
    }
    // Non-last: recordAnswer already advanced the index
  }

  return (
    <QuestionLayout
      leftContent={
        <QuestionPanel
          questions={questions}
          currentIndex={currentQuestionIndex}
          answers={answers}
          onAnswer={handleAnswer}
          onBack={goBack}
          onNext={handleNext}
        />
      }
      rightContent={
        <RightPanel runningScore={runningScore} />
      }
    />
  )
}
