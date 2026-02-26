// src/features/risk-profile/questionnaire/QuestionPanel.tsx

import { useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ProgressIndicator } from './ProgressIndicator'
import { QuestionCard } from './QuestionCard'
import { QuestionNavigation } from './QuestionNavigation'
import type { Question, SessionAnswer } from '../../../types/riskProfile'

interface QuestionPanelProps {
  questions: Question[]
  currentIndex: number
  answers: Record<string, SessionAnswer>
  onAnswer: (questionId: string, answerId: string, score: number) => void
  onBack: () => void
  onNext: () => void
}

export function QuestionPanel({ questions, currentIndex, answers, onAnswer, onBack, onNext }: QuestionPanelProps) {
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward')
  const prevIndex = useRef(currentIndex)

  useEffect(() => {
    if (currentIndex > prevIndex.current) setDirection('forward')
    else if (currentIndex < prevIndex.current) setDirection('backward')
    prevIndex.current = currentIndex
  }, [currentIndex])

  const currentQuestion = questions[currentIndex]
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : undefined
  const selectedAnswerId = currentAnswer?.answerId ?? null
  const canGoBack = currentIndex > 0
  const canGoNext = selectedAnswerId !== null
  const isLastQuestion = currentIndex === questions.length - 1

  const variants = {
    enterForward: { x: 40, opacity: 0 },
    enterBackward: { x: -40, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exitForward: { x: -40, opacity: 0 },
    exitBackward: { x: 40, opacity: 0 },
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <ProgressIndicator current={currentIndex + 1} total={questions.length} />
        <span className="text-xs text-navy/40 font-medium">
          {currentIndex + 1} of {questions.length}
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={currentIndex}
          initial={direction === 'forward' ? variants.enterForward : variants.enterBackward}
          animate={variants.center}
          exit={direction === 'forward' ? variants.exitForward : variants.exitBackward}
          transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
        >
          {currentQuestion && (
            <QuestionCard
              question={currentQuestion}
              selectedAnswerId={selectedAnswerId}
              onSelectAnswer={(answerId, score) => onAnswer(currentQuestion.id, answerId, score)}
            />
          )}
        </motion.div>
      </AnimatePresence>

      <QuestionNavigation
        onBack={onBack}
        onNext={onNext}
        canGoBack={canGoBack}
        canGoNext={canGoNext}
        isLastQuestion={isLastQuestion}
      />
    </div>
  )
}
