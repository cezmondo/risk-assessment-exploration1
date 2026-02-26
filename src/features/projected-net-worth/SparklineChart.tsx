/**
 * Non-interactive sparkline: net worth trajectory from today → longevity age
 * with a marker at retirement age. Plan: §12 Surface 1 — Sparkline chart.
 */
import { useNetWorthStore } from '../../store/netWorthStore'
import { DEFAULT_ASSUMPTIONS } from './constants/defaultAssumptions'

const CHART_HEIGHT = 120
const PAD = 8

export function SparklineChart() {
  const { projection, currentAge } = useNetWorthStore()
  const retirementAge = DEFAULT_ASSUMPTIONS.retirementAge
  const longevityAge = DEFAULT_ASSUMPTIONS.longevityAge

  if (projection.length < 2) return null

  const ages = projection.map((p) => p.age)
  const values = projection.map((p) => p.netWorth)
  const minY = Math.min(...values)
  const maxY = Math.max(...values)
  const rangeY = maxY - minY || 1
  const width = 800
  const innerW = width - PAD * 2
  const innerH = CHART_HEIGHT - PAD * 2

  const x = (age: number) => PAD + ((age - currentAge) / (longevityAge - currentAge)) * innerW
  const y = (netWorth: number) => PAD + innerH - ((netWorth - minY) / rangeY) * innerH

  const pathD = projection
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p.age)},${y(p.netWorth)}`)
    .join(' ')
  const areaD = `${pathD} L${x(longevityAge)},${CHART_HEIGHT} L${x(currentAge)},${CHART_HEIGHT} Z`

  const retX = x(retirementAge)
  const retPoint = projection.find((p) => p.age === retirementAge)
  const retY = retPoint ? y(retPoint.netWorth) : CHART_HEIGHT / 2

  return (
    <div className="relative w-full h-32">
      <svg
        viewBox={`0 0 ${width} ${CHART_HEIGHT}`}
        className="w-full h-full"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="sparklineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00b09b" stopOpacity={0.2} />
            <stop offset="100%" stopColor="#00b09b" stopOpacity={0} />
          </linearGradient>
        </defs>
        <path d={areaD} fill="url(#sparklineGrad)" />
        <path
          d={pathD}
          fill="none"
          stroke="#00b09b"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Retirement age marker */}
        <line
          x1={retX}
          y1={retY}
          x2={retX}
          y2={CHART_HEIGHT}
          stroke="#0d1f3c"
          strokeWidth={1}
          strokeDasharray="4 3"
          opacity={0.5}
        />
        <circle cx={retX} cy={retY} r={4} fill="#00b09b" stroke="#fff" strokeWidth={1.5} />
      </svg>
      <div
        className="absolute bottom-0 text-[10px] font-medium text-navy/50"
        style={{
          left: `${((retirementAge - currentAge) / (longevityAge - currentAge)) * 100}%`,
          transform: 'translateX(-50%)',
        }}
      >
        Retirement
      </div>
    </div>
  )
}
