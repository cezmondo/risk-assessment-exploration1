/**
 * Early retirement insight: "Based on your savings rate, you could retire at [age]."
 * Optional; only when inference is confident. Plan §12 Surface 1 & 2.1
 */
import { useState } from 'react'
import { useProjectionStore } from '../../store/projectionStore'

/** Naive check: if projected NW at 60 is above a threshold, suggest early retirement. */
function inferEarlyRetirementAge(
  projection: { age: number; netWorth: number }[],
  spendingRate: number,
  monthlyRetirementIncome: number
): number | null {
  const annualIncome = monthlyRetirementIncome * 12
  for (let age = 60; age >= 40; age--) {
    const point = projection.find((p) => p.age === age)
    if (!point || point.netWorth <= 0) continue
    const drawdown = point.netWorth * spendingRate - annualIncome
    if (drawdown <= 0) continue // income covers withdrawal
    const sustainable = point.netWorth * 0.04 >= annualIncome + 20000 // rough: can support 20k/yr draw
    if (sustainable) return age
  }
  return null
}

export function InsightCallout() {
  const { activeProjection, getActiveScenario } = useProjectionStore()
  const scenario = getActiveScenario()
  const [dismissed, setDismissed] = useState(false)
  const [confirming, setConfirming] = useState(false)

  if (dismissed || !scenario) return null

  const spendingRate = scenario.assumptions.spendingRateRetirement ?? 0.04
  const monthlyIncome = scenario.assumptions.monthlyRetirementIncome ?? 0
  const earlyAge = inferEarlyRetirementAge(activeProjection, spendingRate, monthlyIncome)

  if (earlyAge == null || earlyAge >= scenario.assumptions.retirementAge) return null

  const handleApply = () => {
    scenario && useProjectionStore.getState().updateScenarioAssumptions(scenario.id, { retirementAge: earlyAge })
    setConfirming(false)
  }

  if (confirming) {
    return (
      <div className="rounded-xl border border-teal bg-teal/10 p-4">
        <p className="text-sm text-navy font-medium">Update retirement age to {earlyAge}?</p>
        <div className="flex gap-2 mt-2">
          <button type="button" onClick={handleApply} className="px-3 py-1.5 rounded-lg bg-teal text-white text-sm font-medium">Yes, update</button>
          <button type="button" onClick={() => setConfirming(false)} className="px-3 py-1.5 rounded-lg border border-slate-border text-sm">Cancel</button>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-teal bg-teal/10 p-4 flex items-start justify-between gap-2">
      <p className="text-sm text-navy">
        Based on your savings rate, you could retire at <strong>age {earlyAge}</strong>.
      </p>
      <div className="flex items-center gap-1 flex-shrink-0">
        <button
          type="button"
          onClick={() => setConfirming(true)}
          className="text-xs font-semibold text-teal hover:underline"
        >
          Update plan
        </button>
        <button type="button" onClick={() => setDismissed(true)} className="text-navy/40 hover:text-navy text-xs" aria-label="Dismiss">×</button>
      </div>
    </div>
  )
}
