// src/features/risk-profile/questionnaire/RightPanel.tsx

import { HorizontalRiskBar } from './HorizontalRiskBar'

interface RightPanelProps {
  runningScore: number
}

export function RightPanel({ runningScore }: RightPanelProps) {
  return (
    <div className="bg-white rounded-3xl shadow-card p-6 flex flex-col gap-6 sticky top-6">
      <div className="flex flex-col w-full">
        <p className="text-xs font-semibold text-navy/40 uppercase tracking-wider mb-4">
          Your risk profile
        </p>
        <p className="text-sm text-navy/70 mb-6">
          Where you are on the spectrum — based on your answers so far.
        </p>
        <HorizontalRiskBar runningScore={runningScore} />
      </div>
    </div>
  )
}
