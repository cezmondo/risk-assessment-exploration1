// src/features/settings/financial-profile/sheets/UpdateProfileSheet.tsx

import { useState } from 'react'
import { BottomSheet } from '../../../../shared/components/bottom-sheet/BottomSheet'
import { AnswerOption } from '../../../risk-profile/questionnaire/AnswerOption'
import { getUpdateQuestions } from '../../../../constants/questions'
import { resolveArchetype } from '../../../risk-profile/utils/archetypeResolver'
import { ARCHETYPES } from '../../../../constants/archetypes'
import { SameArchetypeConfirmation } from './SameArchetypeConfirmation'
import { ArchetypeChangeReveal } from './ArchetypeChangeReveal'
import { BeforeAfterAdviceComparison } from './BeforeAfterAdviceComparison'
import type { RiskProfile } from '../../../../types/riskProfile'

const UPDATE_QUESTIONS = getUpdateQuestions()

type SheetStep = 'questions' | 'same' | 'changed' | 'comparison'

interface UpdateProfileSheetProps {
  isOpen: boolean
  onClose: () => void
  onComplete: (updatedProfile: RiskProfile) => void
  currentProfile: RiskProfile
}

export function UpdateProfileSheet({ isOpen, onClose, onComplete, currentProfile }: UpdateProfileSheetProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, { answerId: string; score: number }>>({})
  const [step, setStep] = useState<SheetStep>('questions')
  const [updatedProfile, setUpdatedProfile] = useState<RiskProfile | null>(null)

  const question = UPDATE_QUESTIONS[currentIndex]
  const selectedAnswerId = question ? answers[question.id]?.answerId ?? null : null
  const isLast = currentIndex === UPDATE_QUESTIONS.length - 1

  const handleSelect = (answerId: string, score: number) => {
    if (!question) return
    setAnswers((prev) => ({ ...prev, [question.id]: { answerId, score } }))
  }

  const handleNext = () => {
    if (!selectedAnswerId) return

    if (isLast) {
      // Merge new answers with existing answers
      const mergedAnswers = [...currentProfile.answers]
      for (const q of UPDATE_QUESTIONS) {
        const newAns = answers[q.id]
        if (!newAns) continue
        const idx = mergedAnswers.findIndex((a) => a.questionId === q.id)
        const rawAnswer = { questionId: q.id, answerId: newAns.answerId, score: newAns.score, dimension: q.dimension, answeredAt: new Date().toISOString() }
        if (idx >= 0) mergedAnswers[idx] = rawAnswer
        else mergedAnswers.push(rawAnswer)
      }

      const newTotal = mergedAnswers
        .filter((a) => ['behavioral_tolerance', 'ability_to_take_risk', 'need_to_take_risk'].includes(a.dimension))
        .reduce((sum, a) => sum + a.score, 0)

      const newArchetypeId = resolveArchetype(newTotal)
      const now = new Date().toISOString()

      const profile: RiskProfile = {
        ...currentProfile,
        archetypeId: newArchetypeId,
        archetypeName: ARCHETYPES[newArchetypeId].name,
        previousArchetypeId: currentProfile.archetypeId,
        answers: mergedAnswers,
        lastUpdatedAt: now,
        profileVersion: currentProfile.profileVersion + 1,
        scores: {
          ...currentProfile.scores,
          total: newTotal,
        },
      }

      setUpdatedProfile(profile)

      if (newArchetypeId !== currentProfile.archetypeId) {
        setStep('changed')
      } else {
        setStep('same')
      }
    } else {
      setCurrentIndex((i) => i + 1)
    }
  }

  const handleDone = () => {
    if (updatedProfile) onComplete(updatedProfile)
    resetState()
    onClose()
  }

  const resetState = () => {
    setCurrentIndex(0)
    setAnswers({})
    setStep('questions')
    setUpdatedProfile(null)
  }

  const handleClose = () => {
    resetState()
    onClose()
  }

  return (
    <BottomSheet isOpen={isOpen} onClose={handleClose} title={step === 'questions' ? 'Update my profile' : undefined}>
      {step === 'questions' && (
        <div className="px-6 py-5 flex flex-col gap-5">
          <div className="flex items-center gap-2">
            {UPDATE_QUESTIONS.map((_, i) => (
              <div key={i} className="w-2 h-2 rounded-full transition-all duration-300"
                style={{ backgroundColor: i <= currentIndex ? '#0d1f3c' : '#e2e8f0', width: i === currentIndex ? '10px' : '8px', height: i === currentIndex ? '10px' : '8px' }} />
            ))}
            <span className="text-xs text-navy/40 ml-1">{currentIndex + 1} of {UPDATE_QUESTIONS.length}</span>
          </div>

          {question && (
            <div className="flex flex-col gap-4">
              <p className="text-base font-medium text-navy leading-snug">{question.scenario}</p>
              <div className="flex flex-col gap-2">
                {question.options.map((opt) => (
                  <AnswerOption key={opt.id} option={opt} isSelected={selectedAnswerId === opt.id} onSelect={() => handleSelect(opt.id, opt.score)} isDisabled={false} />
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            {currentIndex > 0 && (
              <button type="button" onClick={() => setCurrentIndex((i) => i - 1)} className="px-5 py-3 rounded-2xl border border-navy/20 text-navy font-medium text-sm hover:bg-navy/5 transition-colors">Back</button>
            )}
            <button type="button" onClick={handleNext} disabled={!selectedAnswerId} className="flex-1 py-3 px-5 rounded-2xl font-semibold text-sm transition-colors"
              style={{ backgroundColor: selectedAnswerId ? '#0d1f3c' : '#e2e8f0', color: selectedAnswerId ? 'white' : '#9ca3af', cursor: selectedAnswerId ? 'pointer' : 'not-allowed' }}>
              {isLast ? 'Save changes' : 'Continue →'}
            </button>
          </div>
        </div>
      )}

      {step === 'same' && updatedProfile && (
        <SameArchetypeConfirmation archetype={ARCHETYPES[updatedProfile.archetypeId]} onDone={handleDone} />
      )}

      {step === 'changed' && updatedProfile && (
        <ArchetypeChangeReveal
          previousArchetype={ARCHETYPES[currentProfile.archetypeId]}
          newArchetype={ARCHETYPES[updatedProfile.archetypeId]}
          onContinue={() => setStep('comparison')}
        />
      )}

      {step === 'comparison' && updatedProfile && (
        <BeforeAfterAdviceComparison profile={updatedProfile} onDone={handleDone} />
      )}
    </BottomSheet>
  )
}
