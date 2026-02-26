// src/features/risk-profile/reveal/RevealRightPanel.tsx

import { motion } from 'framer-motion'
import { AllocationBreakdown } from './AllocationBreakdown'
import { ArchetypeReferenceList } from './ArchetypeReferenceList'
import type { ArchetypeId, PieAllocation } from '../../../types/riskProfile'

interface RevealRightPanelProps {
  archetypeId: ArchetypeId
  allocation: PieAllocation
}

export function RevealRightPanel({ archetypeId, allocation }: RevealRightPanelProps) {
  return (
    <div className="flex flex-col gap-8 px-8 py-12 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.2 }}
        className="flex flex-col gap-4"
      >
        <h2 className="text-xl font-bold text-navy">Your portfolio allocation</h2>
        <AllocationBreakdown allocation={allocation} />
      </motion.div>

      <div className="border-t border-slate-border" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.35 }}
        className="flex flex-col gap-4"
      >
        <h2 className="text-xl font-bold text-navy">Risk profiles at M1</h2>
        <ArchetypeReferenceList currentArchetypeId={archetypeId} />
      </motion.div>
    </div>
  )
}
