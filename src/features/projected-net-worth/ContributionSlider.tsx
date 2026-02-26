/**
 * Contribution sensitivity: adjust monthly contribution; solid line updates, baseline stays fixed.
 * Plan §12.2.4
 */
import { useProjectionStore } from '../../store/projectionStore'

export function ContributionSlider() {
  const { getActiveScenario, updateScenarioAssumptions } = useProjectionStore()
  const scenario = getActiveScenario()
  const value = scenario?.assumptions.monthlyContribution ?? 1500

  return (
    <div className="rounded-xl border border-slate-border bg-white p-4">
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-medium text-navy">Monthly contribution</label>
        <span className="text-sm font-semibold text-navy tabular-nums">
          ${value.toLocaleString()}
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={5000}
        step={100}
        value={value}
        onChange={(e) => scenario && updateScenarioAssumptions(scenario.id, { monthlyContribution: Number(e.target.value) })}
        className="w-full h-2 rounded-full appearance-none bg-slate-card accent-teal"
      />
      <p className="text-xs text-navy/50 mt-1">Solid line updates in real time. Dotted line is baseline.</p>
    </div>
  )
}
