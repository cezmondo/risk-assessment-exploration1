/**
 * Detail-page state: scenarios, active scenario, stress test, baseline vs active projections.
 * Baseline = default assumptions, no milestones (dotted line). Active = selected scenario + milestones (solid line).
 */
import { create } from 'zustand'
import { DEFAULT_ASSUMPTIONS } from '../features/projected-net-worth/constants/defaultAssumptions'
import { computeProjectionWithOptions } from '../features/projected-net-worth/utils/projectionEngine'
import type { Milestone, Scenario, ScenarioAssumptions, StressTest } from '../features/projected-net-worth/types'
import type { ProjectionPoint } from '../features/projected-net-worth/types'

const BASELINE_ID = 'baseline'
const STORAGE_KEY = 'm1_projection_scenarios'

function defaultAssumptions(): ScenarioAssumptions {
  return {
    retirementAge: DEFAULT_ASSUMPTIONS.retirementAge,
    longevityAge: DEFAULT_ASSUMPTIONS.longevityAge,
    rateOfReturn: DEFAULT_ASSUMPTIONS.rateOfReturn,
    inflationRate: DEFAULT_ASSUMPTIONS.inflationRate,
    spendingRateRetirement: DEFAULT_ASSUMPTIONS.spendingRateRetirement,
    monthlyContribution: 1500,
    monthlyRetirementIncome: 0,
  }
}

function loadScenarios(): Scenario[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch {
    // ignore
  }
  return [
    {
      id: 'default',
      name: 'Default',
      assumptions: { ...defaultAssumptions() },
      milestones: [],
    },
  ]
}

function saveScenarios(scenarios: Scenario[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scenarios))
  } catch {
    // ignore
  }
}

interface ProjectionStore {
  scenarios: Scenario[]
  activeScenarioId: string
  stressTest: StressTest | null
  /** Baseline projection (dotted) - from default assumptions, no milestones */
  baselineProjection: ProjectionPoint[]
  /** Active scenario projection (solid) - from active scenario + stress */
  activeProjection: ProjectionPoint[]

  currentNetWorth: number
  currentAge: number
  /** Baseline contribution (fixed for dotted line); copied from first load */
  baselineMonthlyContribution: number

  setCurrentNetWorth: (v: number) => void
  setCurrentAge: (v: number) => void
  setActiveScenarioId: (id: string) => void
  setStressTest: (t: StressTest | null) => void
  applyStressPreset: (type: StressTest['type'], atAge?: number) => void
  clearStressTest: () => void

  updateScenarioAssumptions: (scenarioId: string, assumptions: Partial<ScenarioAssumptions>) => void
  addMilestone: (scenarioId: string, milestone: Milestone) => void
  updateMilestone: (scenarioId: string, milestoneId: string, updates: Partial<Milestone>) => void
  removeMilestone: (scenarioId: string, milestoneId: string) => void
  addScenario: (name: string) => string
  deleteScenario: (id: string) => void
  duplicateScenario: (id: string, name: string) => string

  refreshProjections: () => void
  getActiveScenario: () => Scenario | null
  getBaselineAtLongevity: () => number
  getActiveAtLongevity: () => number
}

function computeBaseline(
  currentNetWorth: number,
  currentAge: number,
  baselineMonthlyContribution: number
): ProjectionPoint[] {
  return computeProjectionWithOptions({
    currentNetWorth,
    currentAge,
    retirementAge: DEFAULT_ASSUMPTIONS.retirementAge,
    longevityAge: DEFAULT_ASSUMPTIONS.longevityAge,
    rateOfReturn: DEFAULT_ASSUMPTIONS.rateOfReturn,
    inflationRate: DEFAULT_ASSUMPTIONS.inflationRate,
    spendingRateRetirement: DEFAULT_ASSUMPTIONS.spendingRateRetirement,
    monthlyContribution: baselineMonthlyContribution,
    monthlyRetirementIncome: 0,
    milestones: [],
    stressTest: null,
  })
}

function computeActive(
  currentNetWorth: number,
  currentAge: number,
  scenario: Scenario,
  stressTest: StressTest | null
): ProjectionPoint[] {
  return computeProjectionWithOptions({
    currentNetWorth,
    currentAge,
    ...scenario.assumptions,
    milestones: scenario.milestones,
    stressTest,
  })
}

const initialScenarios = loadScenarios()
const firstScenarioId = initialScenarios[0]?.id ?? 'default'
const cw = 562671
const ca = 35
const baseContrib = 1500
const initialBaseline = computeBaseline(cw, ca, baseContrib)
const initialActiveScenario = initialScenarios.find((s) => s.id === firstScenarioId)
const initialActive = initialActiveScenario
  ? computeActive(cw, ca, initialActiveScenario, null)
  : initialBaseline

export const useProjectionStore = create<ProjectionStore>((set, get) => ({
  scenarios: initialScenarios,
  activeScenarioId: firstScenarioId,
  stressTest: null,
  baselineProjection: initialBaseline,
  activeProjection: initialActive,
  currentNetWorth: cw,
  currentAge: ca,
  baselineMonthlyContribution: baseContrib,

  setCurrentNetWorth: (v) => {
    set({ currentNetWorth: v })
    get().refreshProjections()
  },
  setCurrentAge: (v) => {
    set({ currentAge: v })
    get().refreshProjections()
  },
  setActiveScenarioId: (id) => {
    set({ activeScenarioId: id })
    get().refreshProjections()
  },
  setStressTest: (t) => {
    set({ stressTest: t })
    get().refreshProjections()
  },
  applyStressPreset: (type, atAge) => {
    const { currentAge, getActiveScenario } = get()
    const scenario = getActiveScenario()
    const retirementAge = scenario?.assumptions.retirementAge ?? 65
    const age = atAge ?? currentAge + 10
    set({
      stressTest:
        type === 'early_retirement'
          ? { type: 'early_retirement' }
          : { type, atAge: type === 'market_crash' || type === 'job_loss' ? age : undefined },
    })
    get().refreshProjections()
  },
  clearStressTest: () => {
    set({ stressTest: null })
    get().refreshProjections()
  },

  updateScenarioAssumptions: (scenarioId, assumptions) => {
    set((s) => ({
      scenarios: s.scenarios.map((sc) =>
        sc.id === scenarioId ? { ...sc, assumptions: { ...sc.assumptions, ...assumptions } } : sc
      ),
    }))
    get().refreshProjections()
  },
  addMilestone: (scenarioId, milestone) => {
    set((s) => ({
      scenarios: s.scenarios.map((sc) =>
        sc.id === scenarioId ? { ...sc, milestones: [...sc.milestones, milestone] } : sc
      ),
    }))
    saveScenarios(get().scenarios)
    get().refreshProjections()
  },
  updateMilestone: (scenarioId, milestoneId, updates) => {
    set((s) => ({
      scenarios: s.scenarios.map((sc) =>
        sc.id === scenarioId
          ? {
              ...sc,
              milestones: sc.milestones.map((m) => (m.id === milestoneId ? { ...m, ...updates } : m)),
            }
          : sc
      ),
    }))
    saveScenarios(get().scenarios)
    get().refreshProjections()
  },
  removeMilestone: (scenarioId, milestoneId) => {
    set((s) => ({
      scenarios: s.scenarios.map((sc) =>
        sc.id === scenarioId ? { ...sc, milestones: sc.milestones.filter((m) => m.id !== milestoneId) } : sc
      ),
    }))
    saveScenarios(get().scenarios)
    get().refreshProjections()
  },
  addScenario: (name) => {
    const active = get().getActiveScenario()
    const id = `scenario_${Date.now()}`
    const newScenario: Scenario = {
      id,
      name,
      assumptions: active ? { ...active.assumptions } : defaultAssumptions(),
      milestones: active ? active.milestones.map((m) => ({ ...m, id: `${m.id}_${Date.now()}` })) : [],
    }
    set((s) => ({ scenarios: [...s.scenarios, newScenario], activeScenarioId: id }))
    saveScenarios(get().scenarios)
    get().refreshProjections()
    return id
  },
  deleteScenario: (id) => {
    if (id === BASELINE_ID) return
    const { scenarios, activeScenarioId } = get()
    const next = scenarios.filter((s) => s.id !== id)
    if (next.length === 0) return
    const nextActive = activeScenarioId === id ? next[0].id : activeScenarioId
    set({ scenarios: next, activeScenarioId: nextActive })
    saveScenarios(next)
    get().refreshProjections()
  },
  duplicateScenario: (id, name) => {
    const scenario = get().scenarios.find((s) => s.id === id)
    if (!scenario) return id
    const newId = `scenario_${Date.now()}`
    const newScenario: Scenario = {
      id: newId,
      name: name || `${scenario.name} (copy)`,
      assumptions: { ...scenario.assumptions },
      milestones: scenario.milestones.map((m) => ({ ...m, id: `m_${Date.now()}_${m.id}` })),
    }
    set((s) => ({ scenarios: [...s.scenarios, newScenario], activeScenarioId: newId }))
    saveScenarios(get().scenarios)
    get().refreshProjections()
    return newId
  },

  refreshProjections: () => {
    const { currentNetWorth, currentAge, baselineMonthlyContribution, scenarios, activeScenarioId, stressTest } =
      get()
    const baseline = computeBaseline(currentNetWorth, currentAge, baselineMonthlyContribution)
    const activeScenario = scenarios.find((s) => s.id === activeScenarioId)
    const active = activeScenario
      ? computeActive(currentNetWorth, currentAge, activeScenario, stressTest)
      : baseline
    set({ baselineProjection: baseline, activeProjection: active })
  },

  getActiveScenario: () => get().scenarios.find((s) => s.id === get().activeScenarioId) ?? null,
  getBaselineAtLongevity: () => {
    const p = get().baselineProjection
    return p.length > 0 ? p[p.length - 1].netWorth : 0
  },
  getActiveAtLongevity: () => {
    const p = get().activeProjection
    return p.length > 0 ? p[p.length - 1].netWorth : 0
  },
}))
