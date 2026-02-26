// src/features/settings/financial-profile/AllocationSummaryCard.tsx

import { SLICE_COLORS, SLICE_LABELS, SLICE_ORDER } from '../../../constants/allocations'
import type { PieAllocation } from '../../../types/riskProfile'

function MiniPie({ allocation }: { allocation: PieAllocation }) {
  const size = 100
  const cx = 50
  const cy = 50
  const r = 44
  const total = SLICE_ORDER.reduce((s, k) => s + allocation[k], 0)

  let angle = 0
  const slices = SLICE_ORDER.map((key) => {
    const pct = total > 0 ? allocation[key] / total : 0.25
    const sweep = pct * 360
    const start = angle
    angle += sweep
    return { key, start, end: angle }
  })

  function arc(cx: number, cy: number, r: number, startDeg: number, endDeg: number) {
    const toRad = (d: number) => ((d - 90) * Math.PI) / 180
    const s = { x: cx + r * Math.cos(toRad(endDeg)), y: cy + r * Math.sin(toRad(endDeg)) }
    const e = { x: cx + r * Math.cos(toRad(startDeg)), y: cy + r * Math.sin(toRad(startDeg)) }
    const large = endDeg - startDeg > 180 ? 1 : 0
    return `M ${cx} ${cy} L ${s.x} ${s.y} A ${r} ${r} 0 ${large} 0 ${e.x} ${e.y} Z`
  }

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      {slices.map(({ key, start, end }) => (
        <path key={key} d={arc(cx, cy, r, start + 0.8, end - 0.8)} fill={SLICE_COLORS[key]} />
      ))}
      <circle cx={cx} cy={cy} r={20} fill="white" />
    </svg>
  )
}

export function AllocationSummaryCard({ allocation }: { allocation: PieAllocation }) {
  const total = SLICE_ORDER.reduce((s, k) => s + allocation[k], 0)

  return (
    <div className="bg-white rounded-3xl shadow-card p-5">
      <p className="text-sm font-semibold text-navy mb-4">Your allocation</p>
      <div className="flex items-center gap-5">
        <MiniPie allocation={allocation} />
        <div className="flex flex-col gap-2 flex-1">
          {SLICE_ORDER.map((key) => {
            const pct = total > 0 ? Math.round((allocation[key] / total) * 100) : 0
            return (
              <div key={key} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: SLICE_COLORS[key] }} />
                <span className="text-xs text-navy/60 flex-1">{SLICE_LABELS[key]}</span>
                <span className="text-xs font-semibold text-navy tabular-nums">{pct}%</span>
              </div>
            )
          })}
        </div>
      </div>
      <p className="text-xs text-navy/30 mt-3 text-center">Illustrative values</p>
    </div>
  )
}
