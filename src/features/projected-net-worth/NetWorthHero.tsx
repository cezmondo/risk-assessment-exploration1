/**
 * Hero numbers for current and projected net worth (Home module).
 * Plan: §12 Surface 1 — Current net worth + Projected net worth at longevity.
 */
import { useNetWorthStore } from '../../store/netWorthStore'

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

export function NetWorthHero() {
  const { currentNetWorth, projectedAtLongevity } = useNetWorthStore()
  const projected = projectedAtLongevity()

  return (
    <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2">
      <div>
        <p className="text-xs font-semibold text-navy/40 uppercase tracking-wider mb-1">Current net worth</p>
        <p className="text-4xl md:text-5xl font-bold text-navy tracking-tight">{formatCurrency(currentNetWorth)}</p>
      </div>
      <div>
        <p className="text-xs font-semibold text-navy/40 uppercase tracking-wider mb-1">Projected at 95</p>
        <p className="text-3xl md:text-4xl font-bold text-teal tracking-tight">{formatCurrency(projected)}</p>
      </div>
    </div>
  )
}
