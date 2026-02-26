// src/features/risk-profile/questionnaire/AnswerOption.tsx

import { motion } from 'framer-motion'
import type { AnswerOption as AnswerOptionType } from '../../../types/riskProfile'

interface AnswerOptionProps {
  option: AnswerOptionType
  isSelected: boolean
  onSelect: () => void
  isDisabled: boolean
}

export function AnswerOption({ option, isSelected, onSelect, isDisabled }: AnswerOptionProps) {
  return (
    <motion.button
      type="button"
      onClick={!isDisabled ? onSelect : undefined}
      disabled={isDisabled}
      whileHover={!isDisabled && !isSelected ? { y: -1, boxShadow: '0 4px 24px rgba(13,31,60,0.14)' } : {}}
      whileTap={!isDisabled ? { scale: 0.995 } : {}}
      transition={{ duration: 0.15 }}
      className="w-full text-left px-4 py-3.5 rounded-2xl border-2 transition-colors duration-150 flex items-center justify-between gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
      style={{
        borderColor: isSelected ? '#00b09b' : '#e2e8f0',
        backgroundColor: isSelected ? 'rgba(0,176,155,0.05)' : 'white',
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        opacity: isDisabled && !isSelected ? 0.6 : 1,
      }}
      aria-pressed={isSelected}
    >
      <span className="text-sm text-navy font-normal leading-snug">{option.text}</span>

      <motion.span
        initial={false}
        animate={{ scale: isSelected ? 1 : 0, opacity: isSelected ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
        style={{ backgroundColor: '#00b09b' }}
      >
        <svg width="11" height="8" viewBox="0 0 11 8" fill="none" aria-hidden="true">
          <path d="M1 4L4 7L10 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.span>
    </motion.button>
  )
}
