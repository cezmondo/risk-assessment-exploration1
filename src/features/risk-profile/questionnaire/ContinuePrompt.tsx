// src/features/risk-profile/questionnaire/ContinuePrompt.tsx

import { motion } from 'framer-motion'

interface ContinuePromptProps {
  questionIndex: number
  totalQuestions: number
  onContinue: () => void
  onStartOver: () => void
}

export function ContinuePrompt({ questionIndex, totalQuestions, onContinue, onStartOver }: ContinuePromptProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(13,31,60,0.5)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="continue-prompt-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
        className="bg-white rounded-3xl shadow-card p-8 w-full max-w-sm flex flex-col gap-6"
      >
        <div className="flex flex-col gap-2">
          <div className="w-10 h-10 rounded-2xl bg-teal/10 flex items-center justify-center mb-1">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M10 3v7l4 4" stroke="#00b09b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="10" cy="10" r="8" stroke="#00b09b" strokeWidth="2" />
            </svg>
          </div>
          <h2 id="continue-prompt-title" className="text-lg font-bold text-navy">
            Pick up where you left off?
          </h2>
          <p className="text-sm text-navy/60 leading-relaxed">
            You were on Question {questionIndex + 1} of {totalQuestions}. Continue where you left off or start fresh.
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onContinue}
            className="w-full py-3 px-6 rounded-2xl bg-navy text-white font-semibold text-sm hover:bg-navy-light transition-colors duration-150 focus:outline-none"
          >
            Continue from Q{questionIndex + 1}
          </button>
          <button
            type="button"
            onClick={onStartOver}
            className="w-full py-2.5 px-6 rounded-2xl border border-navy/20 text-navy font-medium text-sm hover:bg-navy/5 transition-colors duration-150 focus:outline-none"
          >
            Start over
          </button>
        </div>
      </motion.div>
    </div>
  )
}
