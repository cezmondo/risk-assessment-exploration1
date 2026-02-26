/**
 * Projected Net Worth Detail Page — Phases 2–5.
 * Chart (solid + dotted), pins, scenarios, contribution, retirement income, stress tests, milestones.
 */
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useNetWorthStore } from '../../store/netWorthStore'
import { useProjectionStore } from '../../store/projectionStore'

import { ProjectionChart } from './ProjectionChart'
import { ScenarioSelector } from './ScenarioSelector'
import { ContributionSlider } from './ContributionSlider'
import { RetirementIncomePanel } from './RetirementIncomePanel'
import { StressTestPresets } from './StressTestPresets'
import { CustomizeAssumptionsModal } from './CustomizeAssumptionsModal'
import { SummaryStatBar } from './SummaryStatBar'
import { AddMilestoneModal } from './AddMilestoneModal'
import { MilestoneSidePanel } from './MilestoneSidePanel'
import { InsightCallout } from './InsightCallout'

export function ProjectedNetWorthPage() {
  const navigate = useNavigate()
  const [assumptionsOpen, setAssumptionsOpen] = useState(false)
  const [milestoneModalOpen, setMilestoneModalOpen] = useState(false)

  const { currentNetWorth, currentAge } = useNetWorthStore()
  const { setCurrentNetWorth, setCurrentAge, refreshProjections } = useProjectionStore()

  useEffect(() => {
    setCurrentNetWorth(currentNetWorth)
    setCurrentAge(currentAge)
  }, [currentNetWorth, currentAge, setCurrentNetWorth, setCurrentAge])

  useEffect(() => {
    refreshProjections()
  }, [refreshProjections])

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-slate-border px-4 md:px-6 py-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => navigate('/home')}
          className="p-2 rounded-lg hover:bg-slate-card text-navy transition-colors"
          aria-label="Back to home"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M12.5 15l-5-5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-navy">Projected net worth</h1>
        <div className="flex-1 flex flex-wrap items-center gap-2 justify-end">
          <ScenarioSelector />
          <button
            type="button"
            onClick={() => setAssumptionsOpen(true)}
            className="px-3 py-2 rounded-xl border border-slate-border text-sm font-medium text-navy hover:bg-slate-card"
          >
            Customize assumptions
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Chart + controls */}
          <div className="lg:col-span-2 space-y-4">
            <InsightCallout />

            <div className="rounded-2xl border border-slate-border bg-white p-4 md:p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-navy/50">Solid = active scenario · Dotted = baseline</span>
              </div>
              <ProjectionChart />
            </div>

            <SummaryStatBar />

            <ContributionSlider />
            <RetirementIncomePanel />
            <StressTestPresets />
          </div>

          {/* Right: Milestones */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-navy">Milestones & goals</p>
              <button
                type="button"
                onClick={() => setMilestoneModalOpen(true)}
                className="px-3 py-2 rounded-xl bg-teal text-white text-sm font-semibold hover:bg-teal/90 flex items-center gap-1"
              >
                <span>+</span> Add milestone
              </button>
            </div>
            <MilestoneSidePanel />
          </div>
        </div>
      </main>

      <CustomizeAssumptionsModal isOpen={assumptionsOpen} onClose={() => setAssumptionsOpen(false)} />
      <AddMilestoneModal isOpen={milestoneModalOpen} onClose={() => setMilestoneModalOpen(false)} />
    </div>
  )
}
