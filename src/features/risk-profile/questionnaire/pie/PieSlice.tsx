// src/features/risk-profile/questionnaire/pie/PieSlice.tsx

import { motion } from 'framer-motion'

interface PieSliceProps {
  cx: number
  cy: number
  radius: number
  startAngle: number
  endAngle: number
  color: string
  label: string
}

function polarToCartesian(cx: number, cy: number, radius: number, angleDeg: number) {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx + radius * Math.cos(angleRad), y: cy + radius * Math.sin(angleRad) }
}

function describeArc(cx: number, cy: number, radius: number, startAngle: number, endAngle: number): string {
  const clampedEnd = Math.abs(endAngle - startAngle) >= 360 ? startAngle + 359.999 : endAngle
  const start = polarToCartesian(cx, cy, radius, clampedEnd)
  const end = polarToCartesian(cx, cy, radius, startAngle)
  const largeArcFlag = clampedEnd - startAngle > 180 ? 1 : 0
  return ['M', cx, cy, 'L', start.x, start.y, 'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y, 'Z'].join(' ')
}

export function PieSlice({ cx, cy, radius, startAngle, endAngle, color, label }: PieSliceProps) {
  const d = describeArc(cx, cy, radius, startAngle, endAngle)
  return (
    <motion.path
      d={d}
      fill={color}
      aria-label={label}
      animate={{ d }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
    />
  )
}
