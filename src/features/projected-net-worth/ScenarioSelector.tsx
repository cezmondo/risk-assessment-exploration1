/**
 * Scenario selector: dropdown + New scenario. Plan §12.2.5
 */
import { useState } from 'react'
import { useProjectionStore } from '../../store/projectionStore'

export function ScenarioSelector() {
  const { scenarios, activeScenarioId, setActiveScenarioId, addScenario } = useProjectionStore()
  const [newName, setNewName] = useState('')
  const [showNew, setShowNew] = useState(false)

  const handleNew = () => {
    const name = newName.trim() || 'New scenario'
    addScenario(name)
    setNewName('')
    setShowNew(false)
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <label className="text-sm font-medium text-navy">Scenario</label>
      <select
        value={activeScenarioId}
        onChange={(e) => setActiveScenarioId(e.target.value)}
        className="px-3 py-2 rounded-xl border border-slate-border bg-white text-navy text-sm font-medium"
      >
        {scenarios.map((s) => (
          <option key={s.id} value={s.id}>{s.name}</option>
        ))}
      </select>
      {showNew ? (
        <span className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Scenario name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleNew()}
            className="px-3 py-1.5 rounded-lg border border-slate-border text-sm w-40"
          />
          <button type="button" onClick={handleNew} className="text-sm font-semibold text-teal">Add</button>
          <button type="button" onClick={() => { setShowNew(false); setNewName('') }} className="text-sm text-navy/50">Cancel</button>
        </span>
      ) : (
        <button
          type="button"
          onClick={() => setShowNew(true)}
          className="px-3 py-2 rounded-xl border border-teal text-teal text-sm font-medium hover:bg-teal/10"
        >
          + New scenario
        </button>
      )}
    </div>
  )
}
