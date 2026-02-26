// src/features/settings/financial-profile/sheets/RefineProfileSheet.tsx

import { useState } from 'react'
import { BottomSheet } from '../../../../shared/components/bottom-sheet/BottomSheet'
import { AnswerOption } from '../../../risk-profile/questionnaire/AnswerOption'
import { REFINE_QUESTIONS } from '../../../../constants/questions'
import type { RiskProfile } from '../../../../types/riskProfile'

interface RefineProfileSheetProps {
  isOpen: boolean
  onClose: () => void
  onComplete: (updatedProfile: RiskProfile) => void
  currentProfile: RiskProfile
}

export function RefineProfileSheet({ isOpen, onClose, onComplete, currentProfile }: RefineProfileSheetProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, { answerId: string; score: number }>>({})

  const question = REFINE_QUESTIONS[currentIndex]
  const selectedAnswerId = question ? answers[question.id]?.answerId ?? null : null
  const isLast = currentIndex === REFINE_QUESTIONS.length - 1

  const handleSelect = (answerId: string, score: number) => {
    if (!question) return
    setAnswers((prev) => ({ ...prev, [question.id]: { answerId, score } }))
  }

  const handleNext = () => {
    if (!selectedAnswerId) return
    if (isLast) {
      const now = new Date().toISOString()
      onComplete({
        ...currentProfile,
        completionDepth: 'refined',
        completionPercent: 70,
        refinedCompletedAt: now,
        lastUpdatedAt: now,
        profileVersion: currentProfile.profileVersion + 1,
      })
      setCurrentIndex(0)
      setAnswers({})
    } else {
      setCurrentIndex((i) => i + 1)
    }
  }

  const handleBack = () => {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1)
  }

  const handleClose = () => {
    setCurrentIndex(0)
    setAnswers({})
    onClose()
  }

  return (
    <BottomSheet isOpen={isOpen} onClose={handleClose} title="Refine my profile">
      <div className="px-6 py-5 flex flex-col gap-5">
        {/* Progress dots */}
        <div className="flex items-center gap-2">
          {REFINE_QUESTIONS.map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full transition-all duration-300"
              style={{ backgroundColor: i <= currentIndex ? '#00b09b' : '#e2e8f0', width: i === currentIndex ? '10px' : '8px', height: i === currentIndex ? '10px' : '8px' }}
            />
          ))}
          <span className="text-xs text-navy/40 ml-1">{currentIndex + 1} of {REFINE_QUESTIONS.length}</span>
        </div>

        {question && (
          <div className="flex flex-col gap-4">
            <p className="text-base font-medium text-navy leading-snug">{question.scenario}</p>
            <div className="flex flex-col gap-2">
              {question.options.map((opt) => (
                <AnswerOption
                  key={opt.id}
                  option={opt}
                  isSelected={selectedAnswerId === opt.id}
                  onSelect={() => handleSelect(opt.id, opt.score)}
                  isDisabled={false}
                />
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-2">
          {currentIndex > 0 && (
            <button type="button" onClick={handleBack} className="px-5 py-3 rounded-2xl border border-navy/20 text-navy font-medium text-sm hover:bg-navy/5 transition-colors">
              Back
            </button>
          )}
          <button
            type="button"
            onClick={handleNext}
            disabled={!selectedAnswerId}
            className="flex-1 py-3 px-5 rounded-2xl font-semibold text-sm transition-colors"
            style={{ backgroundColor: selectedAnswerId ? '#0d1f3c' : '#e2e8f0', color: selectedAnswerId ? 'white' : '#9ca3af', cursor: selectedAnswerId ? 'pointer' : 'not-allowed' }}
          >
            {isLast ? 'Complete refinement' : 'Continue →'}
          </button>
        </div>
      </div>
    </BottomSheet>
  )
}
