// src/features/risk-profile/questionnaire/pie/RiskDimensionsPie.tsx

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  DIMENSION_ORDER,
  DIMENSION_LABELS,
  DIMENSION_COLORS,
  type RiskDimensionKey,
} from '../../../../constants/riskDimensions'

export interface RunningDimensionScores {
  behavioralTolerance: number
  abilityToTakeRisk: number
  needToTakeRisk: number
}

interface RiskDimensionsPieProps {
  runningDimensionScores: RunningDimensionScores
}

function polarToCartesian(cx: number, cy: number, radius: number, angleDeg: number) {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx + radius * Math.cos(angleRad), y: cy + radius * Math.sin(angleRad) }
}

function describeArc(
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  endAngle: number,
): string {
  const clampedEnd = Math.abs(endAngle - startAngle) >= 360 ? startAngle + 359.999 : endAngle
  const start = polarToCartesian(cx, cy, radius, clampedEnd)
  const end = polarToCartesian(cx, cy, radius, startAngle)
  const largeArcFlag = clampedEnd - startAngle > 180 ? 1 : 0
  return ['M', cx, cy, 'L', start.x, start.y, 'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y, 'Z'].join(' ')
}

interface SliceProps {
  cx: number
  cy: number
  radius: number
  startAngle: number
  endAngle: number
  color: string
  label: string
  pct: number
  isHovered: boolean
  onHover: (hovered: boolean) => void
}

function AnimatedSlice({
  cx,
  cy,
  radius,
  startAngle,
  endAngle,
  color,
  label,
  pct,
  isHovered,
  onHover,
}: SliceProps) {
  const d = describeArc(cx, cy, radius, startAngle, endAngle)
  const tooltipText = `${label}: ${Math.round(pct * 100)}%`
  return (
    <g>
      <title>{tooltipText}</title>
      <motion.path
        d={d}
        fill={color}
        aria-label={tooltipText}
        animate={{ d }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className="cursor-pointer transition-all duration-150"
        style={{
          filter: isHovered ? 'brightness(1.15)' : undefined,
          stroke: isHovered ? 'rgba(255,255,255,0.4)' : 'transparent',
          strokeWidth: isHovered ? 2 : 0,
        }}
        onMouseEnter={() => onHover(true)}
        onMouseLeave={() => onHover(false)}
      />
    </g>
  )
}

export function RiskDimensionsPie({ runningDimensionScores }: RiskDimensionsPieProps) {
  const [hoveredKey, setHoveredKey] = useState<RiskDimensionKey | null>(null)

  const cx = 120
  const cy = 120
  const radius = 108
  const size = 240
  const gap = 1.5

  const raw = DIMENSION_ORDER.map((key) => runningDimensionScores[key])
  const total = raw.reduce((sum, v) => sum + v, 0)
  const values = total === 0 ? [1, 1, 1] : raw
  const valueTotal = values.reduce((s, v) => s + v, 0)
  const slices: { key: RiskDimensionKey; startAngle: number; endAngle: number; pct: number }[] = []
  let currentAngle = 0
  DIMENSION_ORDER.forEach((key, i) => {
    const pct = valueTotal > 0 ? values[i] / valueTotal : 1 / 3
    const sweep = pct * 360
    const startAngle = currentAngle + gap / 2
    const endAngle = currentAngle + sweep - gap / 2
    currentAngle += sweep
    slices.push({ key, startAngle, endAngle, pct })
  })

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label="Risk profile: the 3 elements of risk"
        >
          <circle cx={cx} cy={cy} r={radius + 2} fill="#f7f9fc" />
          {slices.map(({ key, startAngle, endAngle, pct }) => (
            <AnimatedSlice
              key={key}
              cx={cx}
              cy={cy}
              radius={radius}
              startAngle={startAngle}
              endAngle={endAngle}
              color={DIMENSION_COLORS[key]}
              label={DIMENSION_LABELS[key]}
              pct={pct}
              isHovered={hoveredKey === key}
              onHover={(hovered) => setHoveredKey(hovered ? key : null)}
            />
          ))}
          <circle cx={cx} cy={cy} r={48} fill="white" />
        </svg>
        {hoveredKey !== null && (
          <div
            className="absolute left-1/2 -translate-x-1/2 -top-8 px-2 py-1 rounded bg-navy text-white text-xs font-medium whitespace-nowrap pointer-events-none"
            role="tooltip"
          >
            {DIMENSION_LABELS[hoveredKey]}: {Math.round(slices.find((s) => s.key === hoveredKey)!.pct * 100)}%
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2 w-full max-w-[220px]">
        {slices.map(({ key, pct }) => (
          <div
            key={key}
            className="flex items-center justify-between py-1 px-2 -mx-2 rounded cursor-pointer transition-colors"
            style={{ backgroundColor: hoveredKey === key ? 'rgba(13, 31, 60, 0.06)' : undefined }}
            onMouseEnter={() => setHoveredKey(key)}
            onMouseLeave={() => setHoveredKey(null)}
          >
            <div className="flex items-center gap-2">
              <span
                className="inline-block w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: DIMENSION_COLORS[key] }}
              />
              <span className="text-sm text-navy/70">{DIMENSION_LABELS[key]}</span>
            </div>
            <span className="text-sm font-semibold text-navy">{Math.round(pct * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
