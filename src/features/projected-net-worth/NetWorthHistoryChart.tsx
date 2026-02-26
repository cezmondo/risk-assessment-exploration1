/**
 * Historical net worth chart — past → present.
 * Visually distinct from SparklineChart (projected future):
 *   - Navy/blue gradient instead of teal
 *   - Time range selector (1M / 3M / 6M / 1Y)
 *   - Month labels on x-axis
 *   - No retirement marker
 */
import { useState } from 'react'

const CHART_H = 110
const PAD_X = 4
const PAD_Y = 8
const W = 800

type Range = '1M' | '3M' | '6M' | '1Y'

// Deterministic LCG so the chart looks the same every render
function pseudoRand(seed: number) {
  let s = seed >>> 0
  return () => {
    s = Math.imul(s, 1664525) + 1013904223
    return (s >>> 0) / 0xffffffff
  }
}

/** Generate weekly data points working backwards from endValue over `weeks` weeks. */
function generateHistory(endValue: number, weeks: number): number[] {
  const rand = pseudoRand(Math.floor(endValue))
  const weeklyGrowth = 0.0023
  const vol = 0.011
  const pts: number[] = [endValue]
  let v = endValue
  for (let i = 0; i < weeks; i++) {
    const r = rand()
    const noise = (r - 0.5) * 2 * vol
    v = v / (1 + weeklyGrowth + noise)
    pts.unshift(v)
  }
  return pts
}

const RANGE_WEEKS: Record<Range, number> = { '1M': 4, '3M': 13, '6M': 26, '1Y': 52 }

// Pre-generate full 52-week history for each view type
const TOTAL_HISTORY = generateHistory(562671, 52)    // total net worth
const M1_HISTORY    = generateHistory(489200, 52)    // M1-custodied only

/** Build ~4 evenly spaced month labels for the selected range */
function buildLabels(weeks: number): { label: string; pct: number }[] {
  const now = new Date(2026, 1, 23) // Feb 2026
  const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  const totalDays = weeks * 7
  const ticks = 4
  return Array.from({ length: ticks + 1 }, (_, i) => {
    const offsetDays = Math.round((i / ticks) * totalDays)
    const d = new Date(now)
    d.setDate(d.getDate() - (totalDays - offsetDays))
    return {
      label: monthNames[d.getMonth()],
      pct: (i / ticks) * 100,
    }
  })
}

interface Props {
  view: 'total' | 'm1'
}

export function NetWorthHistoryChart({ view }: Props) {
  const [range, setRange] = useState<Range>('1Y')

  const fullHistory = view === 'total' ? TOTAL_HISTORY : M1_HISTORY
  const weeks = RANGE_WEEKS[range]
  // Slice the last `weeks + 1` points
  const slice = fullHistory.slice(fullHistory.length - (weeks + 1))

  const minV = Math.min(...slice)
  const maxV = Math.max(...slice)
  const rangeV = maxV - minV || 1
  const innerW = W - PAD_X * 2
  const innerH = CHART_H - PAD_Y * 2

  const cx = (i: number) => PAD_X + (i / (slice.length - 1)) * innerW
  const cy = (v: number) => PAD_Y + innerH - ((v - minV) / rangeV) * innerH

  const linePath = slice.map((v, i) => `${i === 0 ? 'M' : 'L'}${cx(i)},${cy(v)}`).join(' ')
  const areaPath = `${linePath} L${cx(slice.length - 1)},${CHART_H} L${cx(0)},${CHART_H} Z`

  const endX = cx(slice.length - 1)
  const endY = cy(slice[slice.length - 1])

  const labels = buildLabels(weeks)

  const change = slice[slice.length - 1] - slice[0]
  const changePct = ((change / slice[0]) * 100).toFixed(1)
  const isUp = change >= 0

  return (
    <div className="w-full">
      {/* Range selector + change badge */}
      <div className="flex items-center justify-between mb-3">
        <span
          className="text-xs font-semibold"
          style={{ color: isUp ? '#00b09b' : '#e55' }}
        >
          {isUp ? '+' : ''}
          {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(change)}
          {' '}({isUp ? '+' : ''}{changePct}%)
        </span>
        <div className="flex rounded-lg border border-slate-border overflow-hidden">
          {(['1M', '3M', '6M', '1Y'] as Range[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className="px-2.5 py-1 text-[11px] font-semibold transition-colors"
              style={{
                backgroundColor: range === r ? '#0d1f3c' : 'transparent',
                color: range === r ? 'white' : '#0d1f3c60',
                borderLeft: r !== '1M' ? '1px solid #e2e8f0' : undefined,
              }}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="relative w-full" style={{ height: CHART_H + 16 }}>
        <svg
          viewBox={`0 0 ${W} ${CHART_H}`}
          className="w-full"
          style={{ height: CHART_H }}
          preserveAspectRatio="none"
          aria-hidden
        >
          <defs>
            <linearGradient id={`histGrad-${view}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e3a6e" stopOpacity={0.18} />
              <stop offset="100%" stopColor="#1e3a6e" stopOpacity={0} />
            </linearGradient>
          </defs>
          <path d={areaPath} fill={`url(#histGrad-${view})`} />
          <path
            d={linePath}
            fill="none"
            stroke="#2C426D"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* End dot */}
          <circle cx={endX} cy={endY} r={4.5} fill="#2C426D" stroke="#fff" strokeWidth={2} />
        </svg>

        {/* X-axis labels */}
        <div className="absolute bottom-0 left-0 right-0 flex" style={{ paddingLeft: PAD_X, paddingRight: PAD_X }}>
          {labels.map(({ label, pct }) => (
            <span
              key={`${label}-${pct}`}
              className="absolute text-[10px] font-medium text-navy/40"
              style={{ left: `${pct}%`, transform: 'translateX(-50%)' }}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
