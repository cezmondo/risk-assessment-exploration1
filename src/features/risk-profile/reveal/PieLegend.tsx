// src/features/risk-profile/reveal/PieLegend.tsx

import { SLICE_COLORS, SLICE_LABELS, SLICE_ORDER } from '../../../constants/allocations'
import type { PieAllocation } from '../../../types/riskProfile'

export function PieLegend({ allocation }: { allocation: PieAllocation }) {
  const total = SLICE_ORDER.reduce((sum, key) => sum + allocation[key], 0)
  return (
    <div className="flex flex-col gap-2.5">
      {SLICE_ORDER.map((key) => {
        const pct = total > 0 ? Math.round((allocation[key] / total) * 100) : 0
        return (
          <div key={key} className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: SLICE_COLORS[key] }} />
            <span className="text-sm text-navy/70 flex-1">{SLICE_LABELS[key]}</span>
            <span className="text-sm font-semibold text-navy tabular-nums">{pct}%</span>
          </div>
        )
      })}
    </div>
  )
}
