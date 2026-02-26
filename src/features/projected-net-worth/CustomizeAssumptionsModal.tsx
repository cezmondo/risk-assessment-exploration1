/**
 * Customize assumptions for the active scenario. Plan §12.6
 */
import { useState, useEffect } from 'react'
import { useProjectionStore } from '../../store/projectionStore'
import { DEFAULT_ASSUMPTIONS } from './constants/defaultAssumptions'

interface Props {
  isOpen: boolean
  onClose: () => void
}

export function CustomizeAssumptionsModal({ isOpen, onClose }: Props) {
  const { getActiveScenario, updateScenarioAssumptions } = useProjectionStore()
  const scenario = getActiveScenario()
  const [retirementAge, setRetirementAge] = useState(65)
  const [longevityAge, setLongevityAge] = useState(95)
  const [rateOfReturn, setRateOfReturn] = useState(6)
  const [inflationRate, setInflationRate] = useState(2.5)
  const [spendingRate, setSpendingRate] = useState(4)

  useEffect(() => {
    if (scenario) {
      setRetirementAge(scenario.assumptions.retirementAge)
      setLongevityAge(scenario.assumptions.longevityAge)
      setRateOfReturn(scenario.assumptions.rateOfReturn * 100)
      setInflationRate(scenario.assumptions.inflationRate * 100)
      setSpendingRate(scenario.assumptions.spendingRateRetirement * 100)
    }
  }, [scenario, isOpen])

  const apply = () => {
    if (!scenario) return
    updateScenarioAssumptions(scenario.id, {
      retirementAge,
      longevityAge,
      rateOfReturn: rateOfReturn / 100,
      inflationRate: inflationRate / 100,
      spendingRateRetirement: spendingRate / 100,
    })
    onClose()
  }

  const reset = () => {
    setRetirementAge(DEFAULT_ASSUMPTIONS.retirementAge)
    setLongevityAge(DEFAULT_ASSUMPTIONS.longevityAge)
    setRateOfReturn(DEFAULT_ASSUMPTIONS.rateOfReturn * 100)
    setInflationRate(DEFAULT_ASSUMPTIONS.inflationRate * 100)
    setSpendingRate(DEFAULT_ASSUMPTIONS.spendingRateRetirement * 100)
  }

  if (!isOpen) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-navy/50" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto p-6">
        <h2 className="text-lg font-semibold text-navy mb-4">Customize assumptions</h2>
        <p className="text-sm text-navy/60 mb-4">Changes apply to the active scenario only.</p>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-navy/70 mb-1">Retirement age</label>
            <input
              type="number"
              min={50}
              max={85}
              value={retirementAge}
              onChange={(e) => setRetirementAge(Number(e.target.value))}
              className="w-full px-3 py-2 border border-slate-border rounded-lg text-navy"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-navy/70 mb-1">End of plan (longevity) age</label>
            <input
              type="number"
              min={75}
              max={100}
              value={longevityAge}
              onChange={(e) => setLongevityAge(Number(e.target.value))}
              className="w-full px-3 py-2 border border-slate-border rounded-lg text-navy"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-navy/70 mb-1">Rate of return (% per year)</label>
            <input
              type="number"
              min={0}
              max={20}
              step={0.5}
              value={rateOfReturn}
              onChange={(e) => setRateOfReturn(Number(e.target.value))}
              className="w-full px-3 py-2 border border-slate-border rounded-lg text-navy"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-navy/70 mb-1">Inflation rate (% per year)</label>
            <input
              type="number"
              min={0}
              max={10}
              step={0.5}
              value={inflationRate}
              onChange={(e) => setInflationRate(Number(e.target.value))}
              className="w-full px-3 py-2 border border-slate-border rounded-lg text-navy"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-navy/70 mb-1">Spending rate in retirement (% withdrawal)</label>
            <input
              type="number"
              min={1}
              max={10}
              step={0.5}
              value={spendingRate}
              onChange={(e) => setSpendingRate(Number(e.target.value))}
              className="w-full px-3 py-2 border border-slate-border rounded-lg text-navy"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button type="button" onClick={reset} className="px-4 py-2 rounded-xl border border-slate-border text-navy text-sm font-medium hover:bg-slate-card">
            Reset to defaults
          </button>
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-slate-border text-navy text-sm font-medium hover:bg-slate-card">
            Cancel
          </button>
          <button type="button" onClick={apply} className="px-4 py-2 rounded-xl bg-teal text-white text-sm font-semibold hover:bg-teal/90 ml-auto">
            Apply
          </button>
        </div>
      </div>
    </div>
  )
}
