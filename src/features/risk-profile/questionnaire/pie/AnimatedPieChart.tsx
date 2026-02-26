// src/features/risk-profile/questionnaire/pie/AnimatedPieChart.tsx

import { PieSlice } from './PieSlice'
import { SLICE_COLORS, SLICE_LABELS, SLICE_ORDER } from '../../../../constants/allocations'
import type { PieAllocation } from '../../../../types/riskProfile'

interface AnimatedPieChartProps {
  allocation: PieAllocation
  showLabels?: boolean
}

export function AnimatedPieChart({ allocation, showLabels = false }: AnimatedPieChartProps) {
  const cx = 120
  const cy = 120
  const radius = 108
  const size = 240
  const gap = 1.5

  const total = SLICE_ORDER.reduce((sum, key) => sum + allocation[key], 0)

  let currentAngle = 0
  const slices = SLICE_ORDER.map((key) => {
    const pct = total > 0 ? allocation[key] / total : 0.25
    const sweep = pct * 360
    const startAngle = currentAngle + gap / 2
    const endAngle = currentAngle + sweep - gap / 2
    currentAngle += sweep
    return { key, startAngle, endAngle, pct }
  })

  return (
    <div className="flex flex-col items-center gap-4">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label="Portfolio allocation pie chart"
      >
        <circle cx={cx} cy={cy} r={radius + 2} fill="#f7f9fc" />
        {slices.map(({ key, startAngle, endAngle }) => (
          <PieSlice
            key={key}
            cx={cx}
            cy={cy}
            radius={radius}
            startAngle={startAngle}
            endAngle={endAngle}
            color={SLICE_COLORS[key]}
            label={SLICE_LABELS[key]}
          />
        ))}
        <circle cx={cx} cy={cy} r={48} fill="white" />
      </svg>

      {showLabels && (
        <div className="flex flex-col gap-2 w-full max-w-[200px]">
          {slices.map(({ key, pct }) => (
            <div key={key} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="inline-block w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: SLICE_COLORS[key] }}
                />
                <span className="text-sm text-navy/70">{SLICE_LABELS[key]}</span>
              </div>
              <span className="text-sm font-semibold text-navy">{Math.round(pct * 100)}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
