// src/features/risk-profile/questionnaire/ArchetypePreviewItem.tsx

import { motion } from 'framer-motion'
import type { Archetype } from '../../../types/riskProfile'

interface ArchetypePreviewItemProps {
  archetype: Archetype
  status: 'trending' | 'inactive'
}

export function ArchetypePreviewItem({ archetype, status }: ArchetypePreviewItemProps) {
  const isTrending = status === 'trending'

  return (
    <motion.div
      animate={{ opacity: isTrending ? 1 : 0.35 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className="flex items-center gap-3 px-3 py-2 rounded-2xl"
      style={{ backgroundColor: isTrending ? `${archetype.color}14` : 'transparent' }}
    >
      <motion.span
        animate={{ scale: isTrending ? 1.25 : 1 }}
        transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
        className="text-xl leading-none select-none"
        role="img"
        aria-label={archetype.name}
      >
        {archetype.emoji}
      </motion.span>

      <div className="flex flex-col min-w-0">
        <span
          className="text-sm font-semibold leading-tight truncate"
          style={{ color: isTrending ? archetype.color : '#0d1f3c' }}
        >
          {archetype.name}
        </span>
        {isTrending && (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{ fontSize: '10px', color: archetype.color, lineHeight: '1.3' }}
            className="font-medium"
          >
            Trending toward this
          </motion.span>
        )}
      </div>
    </motion.div>
  )
}
