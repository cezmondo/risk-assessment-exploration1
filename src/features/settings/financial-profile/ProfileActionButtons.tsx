// src/features/settings/financial-profile/ProfileActionButtons.tsx

import type { CompletionDepth } from '../../../types/riskProfile'

interface ProfileActionButtonsProps {
  completionDepth: CompletionDepth
  onRefine: () => void
  onUpdate: () => void
}

export function ProfileActionButtons({ completionDepth, onRefine, onUpdate }: ProfileActionButtonsProps) {
  const refineDisabled = completionDepth === 'full'

  return (
    <div className="flex gap-3">
      <button
        type="button"
        onClick={!refineDisabled ? onRefine : undefined}
        disabled={refineDisabled}
        className="flex-1 py-3 px-4 rounded-2xl border-2 font-semibold text-sm transition-colors focus:outline-none"
        style={{
          borderColor: refineDisabled ? '#e2e8f0' : '#00b09b',
          color: refineDisabled ? '#9ca3af' : '#00b09b',
          cursor: refineDisabled ? 'not-allowed' : 'pointer',
          backgroundColor: 'white',
        }}
      >
        {refineDisabled ? 'Profile complete' : 'Refine my profile'}
      </button>
      <button
        type="button"
        onClick={onUpdate}
        className="flex-1 py-3 px-4 rounded-2xl bg-navy text-white font-semibold text-sm hover:bg-navy-light transition-colors focus:outline-none"
      >
        Update my profile
      </button>
    </div>
  )
}
