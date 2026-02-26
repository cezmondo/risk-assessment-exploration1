/**
 * Interactive projection chart: solid (active) + dotted (baseline), anchor pins, milestone pins.
 * Plan §12 Surface 2.1
 */
import { useMemo, useState } from 'react'
import { useProjectionStore } from '../../store/projectionStore'
import type { ProjectionPoint } from './types'

const W = 700
const H = 320
const PAD = { left: 48, right: 24, top: 16, bottom: 40 }

function formatCurrency(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)
}

function buildPath(points: ProjectionPoint[], currentAge: number, longevityAge: number, pad: typeof PAD): string {
  if (points.length < 2) return ''
  const minY = Math.min(...points.map((p) => p.netWorth))
  const maxY = Math.max(...points.map((p) => p.netWorth))
  const range = maxY - minY || 1
  const x = (age: number) => pad.left + ((age - currentAge) / (longevityAge - currentAge)) * (W - pad.left - pad.right)
  const y = (nw: number) => pad.top + (H - pad.top - pad.bottom) * (1 - (nw - minY) / range)
  return points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p.age)},${y(p.netWorth)}`).join(' ')
}

function getYAtAge(points: ProjectionPoint[], age: number): number | null {
  const p = points.find((x) => x.age === age)
  return p?.netWorth ?? null
}

export function ProjectionChart() {
  const {
    baselineProjection,
    activeProjection,
    currentAge,
    getActiveScenario,
    stressTest,
  } = useProjectionStore()
  const scenario = getActiveScenario()
  const retirementAge = scenario?.assumptions.retirementAge ?? 65
  const longevityAge = scenario?.assumptions.longevityAge ?? 95
  const milestones = scenario?.milestones ?? []

  const [hoveredPin, setHoveredPin] = useState<{ type: 'retirement' | 'longevity'; age: number } | { type: 'milestone'; id: string } | null>(null)

  const ageEnd = Math.max(longevityAge, ...baselineProjection.map((p) => p.age), ...activeProjection.map((p) => p.age))
  const ageStart = currentAge

  const baselinePath = useMemo(
    () => buildPath(baselineProjection, ageStart, ageEnd, PAD),
    [baselineProjection, ageStart, ageEnd]
  )
  const activePath = useMemo(
    () => buildPath(activeProjection, ageStart, ageEnd, PAD),
    [activeProjection, ageStart, ageEnd]
  )

  const minY = Math.min(
    ...baselineProjection.map((p) => p.netWorth),
    ...activeProjection.map((p) => p.netWorth)
  )
  const maxY = Math.max(
    ...baselineProjection.map((p) => p.netWorth),
    ...activeProjection.map((p) => p.netWorth)
  )
  const range = maxY - minY || 1
  const x = (age: number) =>
    PAD.left + ((age - ageStart) / (ageEnd - ageStart)) * (W - PAD.left - PAD.right)
  const y = (nw: number) =>
    PAD.top + (H - PAD.top - PAD.bottom) * (1 - (nw - minY) / range)

  const retY = getYAtAge(activeProjection, retirementAge)
  const endY = getYAtAge(activeProjection, longevityAge)

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto min-h-[280px]"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Grid lines */}
        {[0.25, 0.5, 0.75].map((t) => (
          <line
            key={t}
            x1={PAD.left}
            y1={PAD.top + (H - PAD.top - PAD.bottom) * (1 - t)}
            x2={W - PAD.right}
            y2={PAD.top + (H - PAD.top - PAD.bottom) * (1 - t)}
            stroke="#e2e8f0"
            strokeWidth={0.5}
          />
        ))}

        {/* Baseline (dotted) */}
        <path
          d={baselinePath}
          fill="none"
          stroke="#0d1f3c"
          strokeWidth={1.5}
          strokeDasharray="6 4"
          opacity={0.5}
        />

        {/* Active (solid) */}
        <path
          d={activePath}
          fill="none"
          stroke="#00b09b"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Retirement pin */}
        {retY != null && (
          <g>
            <line
              x1={x(retirementAge)}
              y1={y(retY)}
              x2={x(retirementAge)}
              y2={H - PAD.bottom}
              stroke="#0d1f3c"
              strokeWidth={1}
              strokeDasharray="4 3"
              opacity={0.4}
            />
            <circle
              cx={x(retirementAge)}
              cy={y(retY)}
              r={6}
              fill="#00b09b"
              stroke="#fff"
              strokeWidth={2}
              onMouseEnter={() => setHoveredPin({ type: 'retirement', age: retirementAge })}
              onMouseLeave={() => setHoveredPin(null)}
            />
          </g>
        )}

        {/* End of plan pin */}
        {endY != null && (
          <g>
            <circle
              cx={x(longevityAge)}
              cy={y(endY)}
              r={5}
              fill="#0d1f3c"
              stroke="#fff"
              strokeWidth={1.5}
              onMouseEnter={() => setHoveredPin({ type: 'longevity', age: longevityAge })}
              onMouseLeave={() => setHoveredPin(null)}
            />
          </g>
        )}

        {/* Milestone pins */}
        {milestones.map((m) => {
          const nw = getYAtAge(activeProjection, m.targetAge)
          if (nw == null) return null
          return (
            <circle
              key={m.id}
              cx={x(m.targetAge)}
              cy={y(nw)}
              r={4}
              fill="#f5a623"
              stroke="#fff"
              strokeWidth={1.5}
              onMouseEnter={() => setHoveredPin({ type: 'milestone', id: m.id })}
              onMouseLeave={() => setHoveredPin(null)}
            />
          )
        })}
      </svg>

      {/* X-axis labels */}
      <div className="flex justify-between px-2 text-xs text-navy/50 -mt-2" style={{ marginLeft: PAD.left, marginRight: PAD.right }}>
        <span>Age {ageStart}</span>
        <span>Retirement ({retirementAge})</span>
        <span>End of plan ({ageEnd})</span>
      </div>

      {/* Tooltip (below chart when pin hovered) */}
      {hoveredPin && (
        <div className="mt-2 p-2 rounded-lg bg-slate-card border border-slate-border text-xs text-navy max-w-xs">
          {hoveredPin.type === 'retirement' && (
            <>Retirement at {hoveredPin.age} · {formatCurrency(getYAtAge(activeProjection, hoveredPin.age) ?? 0)}</>
          )}
          {hoveredPin.type === 'longevity' && (
            <>End of plan at {hoveredPin.age} · {formatCurrency(getYAtAge(activeProjection, hoveredPin.age) ?? 0)}</>
          )}
          {hoveredPin.type === 'milestone' && (() => {
            const m = milestones.find((x) => x.id === hoveredPin.id)
            if (!m) return null
            const nw = getYAtAge(activeProjection, m.targetAge)
            return (
              <>
                <strong>{m.name}</strong> — Age {m.targetAge} · {formatCurrency(nw ?? 0)}
              </>
            )
          })()}
        </div>
      )}

      {stressTest && (
        <p className="text-xs text-amber-600 mt-2">
          Stress applied: {stressTest.type.replace('_', ' ')}
          {stressTest.atAge != null && ` at age ${stressTest.atAge}`}
        </p>
      )}
    </div>
  )
}
