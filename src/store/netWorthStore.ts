import { create } from 'zustand'
import { computeProjection, type ProjectionPoint } from '../features/projected-net-worth/utils/projectionEngine'
import { DEFAULT_ASSUMPTIONS } from '../features/projected-net-worth/constants/defaultAssumptions'

const STORAGE_KEY = 'm1_net_worth'

interface NetWorthStore {
  /** Current net worth (assets - liabilities); from balance sheet when integrated */
  currentNetWorth: number
  /** User's current age */
  currentAge: number
  /** Monthly contribution (from transfer data when integrated) */
  monthlyContribution: number
  /** Cached projection series; recomputed when inputs change */
  projection: ProjectionPoint[]

  setCurrentNetWorth: (value: number) => void
  setCurrentAge: (age: number) => void
  setMonthlyContribution: (value: number) => void
  /** Recompute projection from current state and default assumptions */
  refreshProjection: () => void
  /** Projected net worth at longevity age (convenience) */
  projectedAtLongevity: () => number
}

function loadPersisted(): { currentNetWorth: number; currentAge: number; monthlyContribution: number } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      return {
        currentNetWorth: Number(parsed.currentNetWorth) || 562671,
        currentAge: Number(parsed.currentAge) || 35,
        monthlyContribution: Number(parsed.monthlyContribution) || 1500,
      }
    }
  } catch {
    // ignore
  }
  return {
    currentNetWorth: 562671,
    currentAge: 35,
    monthlyContribution: 1500,
  }
}

function savePersisted(state: { currentNetWorth: number; currentAge: number; monthlyContribution: number }) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // ignore
  }
}

function runProjection(
  currentNetWorth: number,
  currentAge: number,
  monthlyContribution: number
): ProjectionPoint[] {
  return computeProjection({
    currentNetWorth,
    currentAge,
    monthlyContribution,
    retirementAge: DEFAULT_ASSUMPTIONS.retirementAge,
    longevityAge: DEFAULT_ASSUMPTIONS.longevityAge,
    rateOfReturn: DEFAULT_ASSUMPTIONS.rateOfReturn,
    spendingRateRetirement: DEFAULT_ASSUMPTIONS.spendingRateRetirement,
    monthlyRetirementIncome: 0,
  })
}

const persisted = loadPersisted()
const initialProjection = runProjection(
  persisted.currentNetWorth,
  persisted.currentAge,
  persisted.monthlyContribution
)

export const useNetWorthStore = create<NetWorthStore>((set, get) => ({
  currentNetWorth: persisted.currentNetWorth,
  currentAge: persisted.currentAge,
  monthlyContribution: persisted.monthlyContribution,
  projection: initialProjection,

  setCurrentNetWorth: (value) => {
    const state = get()
    const next = { ...state, currentNetWorth: value }
    savePersisted({ currentNetWorth: value, currentAge: state.currentAge, monthlyContribution: state.monthlyContribution })
    set({
      currentNetWorth: value,
      projection: runProjection(value, state.currentAge, state.monthlyContribution),
    })
  },

  setCurrentAge: (age) => {
    const state = get()
    savePersisted({ currentNetWorth: state.currentNetWorth, currentAge: age, monthlyContribution: state.monthlyContribution })
    set({
      currentAge: age,
      projection: runProjection(state.currentNetWorth, age, state.monthlyContribution),
    })
  },

  setMonthlyContribution: (value) => {
    const state = get()
    savePersisted({ currentNetWorth: state.currentNetWorth, currentAge: state.currentAge, monthlyContribution: value })
    set({
      monthlyContribution: value,
      projection: runProjection(state.currentNetWorth, state.currentAge, value),
    })
  },

  refreshProjection: () => {
    const state = get()
    set({
      projection: runProjection(state.currentNetWorth, state.currentAge, state.monthlyContribution),
    })
  },

  projectedAtLongevity: () => {
    const { projection } = get()
    return projection.length > 0 ? projection[projection.length - 1].netWorth : 0
  },
}))
