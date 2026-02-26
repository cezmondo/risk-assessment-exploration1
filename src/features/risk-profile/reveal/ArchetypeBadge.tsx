// src/features/risk-profile/reveal/ArchetypeBadge.tsx

import { motion } from 'framer-motion'
import { ArchetypeIllustration } from './ArchetypeIllustration'
import type { ArchetypeId } from '../../../types/riskProfile'

interface ArchetypeBadgeProps {
  archetypeId: ArchetypeId
  color: string
}

export function ArchetypeBadge({ archetypeId, color }: ArchetypeBadgeProps) {
  return (
    <motion.div
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
      className="relative flex items-center justify-center"
      style={{ width: '160px', height: '160px' }}
    >
      <div
        className="absolute inset-0 rounded-full"
        style={{ boxShadow: `0 0 40px ${color}60, 0 0 80px ${color}30` }}
      />
      <div className="relative w-full h-full rounded-full bg-white flex items-center justify-center shadow-card">
        <ArchetypeIllustration archetypeId={archetypeId} />
      </div>
    </motion.div>
  )
}
