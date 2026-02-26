// src/features/risk-profile/questionnaire/HorizontalRiskBar.tsx

import { motion } from 'framer-motion'

const MIN_SCORE = 0
const MAX_SCORE = 24

interface HorizontalRiskBarProps {
  runningScore: number
}

function clampScore(score: number): number {
  return Math.max(MIN_SCORE, Math.min(MAX_SCORE, score))
}

export function HorizontalRiskBar({ runningScore }: HorizontalRiskBarProps) {
  const clamped = clampScore(runningScore)
  const percentage = MAX_SCORE > 0 ? (clamped / MAX_SCORE) * 100 : 0

  return (
    <div
      className="w-full"
      role="img"
      aria-label={`Risk profile: ${clamped === 0 ? 'no answers yet' : `position ${Math.round(percentage)}% toward higher risk`}`}
    >
      <div className="relative w-full h-3 rounded-full bg-slate-200 overflow-visible">
        {/* Gradient track */}
        <div
          className="absolute inset-0 rounded-full opacity-90"
          style={{
            background: 'linear-gradient(90deg, #5b7fa6 0%, #7c5cbf 35%, #00b09b 65%, #f5a623 100%)',
          }}
        />
        {/* Marker: centered on percentage */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white border-2 border-navy shadow-md pointer-events-none z-10"
          initial={{ left: `${percentage}%` }}
          animate={{ left: `${percentage}%` }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          title="Based on your answers so far"
        />
      </div>
      {/* Zone labels: align with score ranges 0–10, 11–15, 16–20, 21–24 */}
      <div className="flex justify-between mt-3 gap-1 text-center">
        <span className="flex-1 text-xs font-medium text-navy/60 min-w-0">Conservative</span>
        <span className="flex-1 text-xs font-medium text-navy/60 min-w-0">Moderate</span>
        <span className="flex-1 text-xs font-medium text-navy/60 min-w-0">Growth-oriented</span>
        <span className="flex-1 text-xs font-medium text-navy/60 min-w-0">Aggressive</span>
      </div>
    </div>
  )
}
