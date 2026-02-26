import type { PieAllocation } from '../../../types/riskProfile'
import { ALLOCATION_BANDS, DEFAULT_ALLOCATION } from '../../../constants/allocations'

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

function lerpAllocation(a: PieAllocation, b: PieAllocation, t: number): PieAllocation {
  return {
    equities: Math.round(lerp(a.equities, b.equities, t)),
    bonds: Math.round(lerp(a.bonds, b.bonds, t)),
    alternatives: Math.round(lerp(a.alternatives, b.alternatives, t)),
    cash: Math.round(lerp(a.cash, b.cash, t)),
  }
}

// Given a running score, interpolate smoothly between the nearest two bands.
export function interpolateAllocation(score: number): PieAllocation {
  if (score <= 0) return DEFAULT_ALLOCATION

  const bands = ALLOCATION_BANDS

  // Below minimum band
  if (score <= bands[0].score) return bands[0].allocation

  // Above maximum band
  if (score >= bands[bands.length - 1].score) return bands[bands.length - 1].allocation

  // Find surrounding bands
  let lower = bands[0]
  let upper = bands[bands.length - 1]

  for (let i = 0; i < bands.length - 1; i++) {
    if (score >= bands[i].score && score <= bands[i + 1].score) {
      lower = bands[i]
      upper = bands[i + 1]
      break
    }
  }

  const t = (score - lower.score) / (upper.score - lower.score)
  return lerpAllocation(lower.allocation, upper.allocation, t)
}
