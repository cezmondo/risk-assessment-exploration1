/**
 * Stress test presets: Market Crash, Job Loss, Early Retirement. Plan §12.2.6
 */
import { useProjectionStore } from '../../store/projectionStore'

export function StressTestPresets() {
  const { stressTest, applyStressPreset, clearStressTest, currentAge } = useProjectionStore()

  return (
    <div className="rounded-xl border border-slate-border bg-white p-4">
      <p className="text-sm font-medium text-navy mb-2">Stress test</p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => applyStressPreset('market_crash', currentAge + 10)}
          className="px-3 py-2 rounded-lg text-xs font-medium border border-slate-border hover:bg-slate-card text-navy"
        >
          Market crash (30% at 45)
        </button>
        <button
          type="button"
          onClick={() => applyStressPreset('job_loss', currentAge + 5)}
          className="px-3 py-2 rounded-lg text-xs font-medium border border-slate-border hover:bg-slate-card text-navy"
        >
          Job loss (6 mo)
        </button>
        <button
          type="button"
          onClick={() => applyStressPreset('early_retirement')}
          className="px-3 py-2 rounded-lg text-xs font-medium border border-slate-border hover:bg-slate-card text-navy"
        >
          Early retirement (−5 yr)
        </button>
        {stressTest && (
          <button
            type="button"
            onClick={clearStressTest}
            className="px-3 py-2 rounded-lg text-xs font-semibold text-teal hover:bg-teal/10"
          >
            Clear stress
          </button>
        )}
      </div>
    </div>
  )
}
