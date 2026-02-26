// src/features/settings/financial-profile/sheets/ArchetypeChangeReveal.tsx

import { motion } from 'framer-motion'
import type { Archetype } from '../../../../types/riskProfile'

interface ArchetypeChangeRevealProps {
  previousArchetype: Archetype
  newArchetype: Archetype
  onContinue: () => void
}

export function ArchetypeChangeReveal({ previousArchetype, newArchetype, onContinue }: ArchetypeChangeRevealProps) {
  return (
    <div className="flex flex-col gap-6 px-6 py-8">
      <div className="text-center">
        <h2 className="text-xl font-bold text-navy">You've evolved</h2>
        <p className="text-sm text-navy/60 mt-1">Your answers reflect a change in your risk profile</p>
      </div>

      <div className="flex items-center gap-4">
        {/* Before */}
        <div className="flex-1 flex flex-col items-center gap-2 opacity-40">
          <span className="text-3xl" role="img" aria-label={previousArchetype.name}>{previousArchetype.emoji}</span>
          <p className="text-xs font-medium text-navy text-center">{previousArchetype.name}</p>
          <p className="text-xs text-navy/50 text-center">Before</p>
        </div>

        <div className="flex flex-col items-center gap-1 text-navy/30">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12h14M14 7l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* After */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22, delay: 0.2 }}
          className="flex-1 flex flex-col items-center gap-2 p-3 rounded-2xl"
          style={{ backgroundColor: `${newArchetype.color}12`, border: `2px solid ${newArchetype.color}30` }}
        >
          <span className="text-3xl" role="img" aria-label={newArchetype.name}>{newArchetype.emoji}</span>
          <p className="text-xs font-bold text-center" style={{ color: newArchetype.color }}>{newArchetype.name}</p>
          <p className="text-xs text-center" style={{ color: newArchetype.color + '99' }}>Now</p>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="w-full py-3.5 px-6 rounded-2xl bg-navy text-white font-semibold hover:bg-navy-light transition-colors"
      >
        See what changed
      </button>
    </div>
  )
}
