// src/features/risk-profile/questionnaire/QuestionNavigation.tsx

interface QuestionNavigationProps {
  onBack: () => void
  onNext: () => void
  canGoBack: boolean
  canGoNext: boolean
  isLastQuestion: boolean
}

export function QuestionNavigation({ onBack, onNext, canGoBack, canGoNext, isLastQuestion }: QuestionNavigationProps) {
  return (
    <div className="flex items-center justify-between gap-4 pt-2">
      <button
        type="button"
        onClick={canGoBack ? onBack : undefined}
        aria-label="Go to previous question"
        className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl border border-navy/20 text-navy font-medium text-sm hover:bg-navy/5 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy/30"
        style={{ visibility: canGoBack ? 'visible' : 'hidden' }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back
      </button>

      <button
        type="button"
        onClick={canGoNext ? onNext : undefined}
        disabled={!canGoNext}
        className="flex items-center gap-2 px-6 py-2.5 rounded-2xl font-semibold text-sm transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-navy/40"
        style={{
          backgroundColor: canGoNext ? '#0d1f3c' : '#d1d5db',
          color: canGoNext ? 'white' : '#9ca3af',
          cursor: canGoNext ? 'pointer' : 'not-allowed',
        }}
      >
        {isLastQuestion ? 'See my profile' : 'Continue'}
        {isLastQuestion && (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>
    </div>
  )
}
