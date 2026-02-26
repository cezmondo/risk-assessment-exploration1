/**
 * Retirement income setup: SS + pension (manual). Plan §12.2.3
 */
import { useProjectionStore } from '../../store/projectionStore'

export function RetirementIncomePanel() {
  const { getActiveScenario, updateScenarioAssumptions } = useProjectionStore()
  const scenario = getActiveScenario()
  const monthly = scenario?.assumptions.monthlyRetirementIncome ?? 0

  return (
    <div className="rounded-xl border border-slate-border bg-white p-4">
      <p className="text-sm font-medium text-navy mb-2">Retirement income (monthly)</p>
      <p className="text-xs text-navy/50 mb-2">Social Security + pension. Manual entry; applied from retirement age.</p>
      <div className="flex items-center gap-2">
        <span className="text-navy/50">$</span>
        <input
          type="number"
          min={0}
          step={100}
          value={monthly || ''}
          onChange={(e) => {
            const v = Number(e.target.value)
            scenario && updateScenarioAssumptions(scenario.id, { monthlyRetirementIncome: isNaN(v) ? 0 : v })
          }}
          placeholder="0"
          className="w-28 px-3 py-2 border border-slate-border rounded-lg text-navy text-sm"
        />
        <span className="text-xs text-navy/50">/ month</span>
      </div>
    </div>
  )
}
