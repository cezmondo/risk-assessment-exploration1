// src/features/chat/ProfileNudgeBanner.tsx

interface ProfileNudgeBannerProps {
  onDismiss: () => void
  onStart: () => void
}

export function ProfileNudgeBanner({ onDismiss, onStart }: ProfileNudgeBannerProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-navy text-white text-sm">
      <p className="flex-1 leading-snug text-white/90 text-xs">
        Complete your risk profile to unlock personalised advice
      </p>
      <button
        type="button"
        onClick={onStart}
        className="flex-shrink-0 px-3 py-1.5 rounded-lg bg-teal text-white text-xs font-semibold hover:bg-teal-dark transition-colors"
      >
        Start
      </button>
      <button
        type="button"
        onClick={onDismiss}
        className="flex-shrink-0 w-6 h-6 flex items-center justify-center text-white/50 hover:text-white transition-colors"
        aria-label="Dismiss"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M9 3L3 9M3 3l6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
}
