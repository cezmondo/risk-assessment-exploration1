// src/features/settings/financial-profile/sheets/SameArchetypeConfirmation.tsx

import type { Archetype } from '../../../../types/riskProfile'

interface SameArchetypeConfirmationProps {
  archetype: Archetype
  onDone: () => void
}

export function SameArchetypeConfirmation({ archetype, onDone }: SameArchetypeConfirmationProps) {
  return (
    <div className="flex flex-col items-center gap-6 px-6 py-8 text-center">
      <span className="text-6xl leading-none" role="img" aria-label={archetype.name}>{archetype.emoji}</span>
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold text-navy">Still a {archetype.name}</h2>
        <p className="text-sm text-navy/60 leading-relaxed max-w-xs">
          Your answers have been updated and M1 Intelligence now has a more precise picture of your situation.
        </p>
      </div>
      <button
        type="button"
        onClick={onDone}
        className="w-full py-3.5 px-6 rounded-2xl bg-navy text-white font-semibold hover:bg-navy-light transition-colors"
      >
        Done
      </button>
    </div>
  )
}
