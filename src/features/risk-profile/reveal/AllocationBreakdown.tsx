// src/features/risk-profile/reveal/AllocationBreakdown.tsx

import { AnimatedPieChart } from '../questionnaire/pie/AnimatedPieChart'
import { PieLegend } from './PieLegend'
import type { PieAllocation } from '../../../types/riskProfile'

export function AllocationBreakdown({ allocation }: { allocation: PieAllocation }) {
  return (
    <div className="bg-white rounded-3xl shadow-card p-6 flex flex-col gap-5">
      <div className="flex justify-center">
        <AnimatedPieChart allocation={allocation} showLabels={false} />
      </div>
      <PieLegend allocation={allocation} />
      <p className="text-xs text-navy/40 leading-snug text-center">
        Illustrative values. Your advisor will refine this.
      </p>
    </div>
  )
}
