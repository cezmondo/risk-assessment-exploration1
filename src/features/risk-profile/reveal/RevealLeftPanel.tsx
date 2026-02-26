// src/features/risk-profile/reveal/RevealLeftPanel.tsx

import { motion } from 'framer-motion'
import { ARCHETYPES } from '../../../constants/archetypes'
import { ArchetypeBadge } from './ArchetypeBadge'
import type { ArchetypeId } from '../../../types/riskProfile'

interface RevealLeftPanelProps {
  archetypeId: ArchetypeId
  onContinue: () => void
  onGoHome: () => void
}

export function RevealLeftPanel({ archetypeId, onContinue, onGoHome }: RevealLeftPanelProps) {
  const archetype = ARCHETYPES[archetypeId]

  return (
    <div
      className="flex flex-col items-center justify-between min-h-full px-8 py-12 text-white"
      style={{ background: archetype.gradient }}
    >
      <div className="flex flex-col items-center gap-8 w-full flex-1">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <ArchetypeBadge archetypeId={archetypeId} color={archetype.color} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="flex flex-col items-center gap-2 text-center"
        >
          <span className="text-5xl leading-none select-none" role="img" aria-label={archetype.name}>
            {archetype.emoji}
          </span>
          <h1 className="text-4xl font-bold text-white leading-tight">{archetype.name}</h1>
          <p className="text-lg text-white/80 leading-snug max-w-xs text-center">{archetype.tagline}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2"
        >
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-sm font-medium border border-white/40 text-white">
            {archetype.toleranceLabel}
          </span>
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-sm font-medium border border-white/40 text-white">
            {archetype.capacityLabel}
          </span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.45 }}
        className="flex flex-col gap-3 w-full mt-10"
      >
        <button
          type="button"
          onClick={onContinue}
          className="w-full py-4 px-6 rounded-2xl bg-navy text-white font-semibold text-base hover:bg-navy-light transition-colors duration-150 focus:outline-none"
        >
          Open my account →
        </button>
        <button
          type="button"
          onClick={onGoHome}
          className="w-full py-3 px-6 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors duration-150 focus:outline-none"
        >
          Back to home
        </button>
        <p className="text-xs text-white/50 text-center leading-snug">
          Update your profile anytime in Financial Profile settings
        </p>
      </motion.div>
    </div>
  )
}
