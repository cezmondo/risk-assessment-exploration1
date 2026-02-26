// src/features/risk-profile/questionnaire/QuestionCard.tsx

import { AnswerOption } from './AnswerOption'
import type { Question } from '../../../types/riskProfile'

interface QuestionCardProps {
  question: Question
  selectedAnswerId: string | null
  onSelectAnswer: (answerId: string, score: number) => void
}

export function QuestionCard({ question, selectedAnswerId, onSelectAnswer }: QuestionCardProps) {
  return (
    <div className="bg-white rounded-3xl shadow-card p-6 flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <span className="text-xs font-semibold text-teal uppercase tracking-wider">
          {question.title}
        </span>
        <p className="text-xs font-medium text-navy/50 uppercase tracking-wide mt-1">
          Picture this:
        </p>
        <p className="text-xl font-medium text-navy leading-snug mt-1">
          {question.scenario}
        </p>
      </div>

      <div className="flex flex-col gap-2.5">
        {question.options.map((option) => (
          <AnswerOption
            key={option.id}
            option={option}
            isSelected={selectedAnswerId === option.id}
            onSelect={() => onSelectAnswer(option.id, option.score)}
            isDisabled={false}
          />
        ))}
      </div>
    </div>
  )
}
