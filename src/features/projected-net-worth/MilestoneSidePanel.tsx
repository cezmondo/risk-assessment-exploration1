/**
 * List milestones for active scenario; edit / delete. Plan §12.2.2
 */
import { useProjectionStore } from '../../store/projectionStore'
import type { Milestone } from './types'

function formatCurrency(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)
}

export function MilestoneSidePanel() {
  const { getActiveScenario, removeMilestone, updateScenarioAssumptions } = useProjectionStore()
  const scenario = getActiveScenario()
  const milestones = scenario?.milestones ?? []

  if (!scenario) return null

  const handleDelete = (id: string) => {
    if (window.confirm('Remove this milestone?')) removeMilestone(scenario.id, id)
  }

  return (
    <div className="rounded-xl border border-slate-border bg-white p-4">
      <p className="text-sm font-medium text-navy mb-3">Milestones</p>
      {milestones.length === 0 ? (
        <p className="text-xs text-navy/50">No milestones yet. Add one to see impact on your projection.</p>
      ) : (
        <ul className="space-y-2">
          {milestones.map((m) => (
            <li
              key={m.id}
              className="flex items-start justify-between gap-2 p-2 rounded-lg bg-slate-card/50"
            >
              <div>
                <p className="text-sm font-medium text-navy">{m.name}</p>
                <p className="text-xs text-navy/50">Age {m.targetAge}</p>
                {(m.oneTimeCost != null && m.oneTimeCost > 0) && (
                  <p className="text-xs text-navy/60">One-time: {formatCurrency(m.oneTimeCost)}</p>
                )}
                {(m.recurringCost != null && m.recurringCost > 0) && (
                  <p className="text-xs text-navy/60">{formatCurrency(m.recurringCost)}/yr × {m.recurringYears ?? 0} yr</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => handleDelete(m.id)}
                className="text-xs text-red-500 hover:underline"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
