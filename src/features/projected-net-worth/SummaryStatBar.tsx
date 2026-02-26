/**
 * Summary: projected NW at longevity (active vs baseline). Plan §12.2.4
 */
import { useProjectionStore } from '../../store/projectionStore'

function formatCurrency(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)
}

export function SummaryStatBar() {
  const { getActiveScenario, getBaselineAtLongevity, getActiveAtLongevity } = useProjectionStore()
  const scenario = getActiveScenario()
  const longevityAge = scenario?.assumptions.longevityAge ?? 95
  const baseline = getBaselineAtLongevity()
  const active = getActiveAtLongevity()

  return (
    <div className="rounded-xl border border-slate-border bg-slate-card/50 px-4 py-3 text-sm">
      <span className="text-navy/60">At age {longevityAge}, projected net worth: </span>
      <strong className="text-teal tabular-nums">{formatCurrency(active)}</strong>
      <span className="text-navy/50"> vs baseline </span>
      <span className="tabular-nums text-navy/70">{formatCurrency(baseline)}</span>
    </div>
  )
}
