import { create } from 'zustand'
import type { RiskProfile } from '../types/riskProfile'

type ProfileStatus = 'none' | 'loading' | 'loaded' | 'error'

interface RiskProfileStore {
  profile: RiskProfile | null
  profileStatus: ProfileStatus
  isFetchingProfile: boolean
  lastSyncedAt: string | null

  setProfile: (profile: RiskProfile) => void
  clearProfile: () => void
  setStatus: (status: ProfileStatus) => void

  // Simulated API calls (replace with real fetch in production)
  fetchProfile: () => Promise<void>
  saveProfile: (profile: RiskProfile) => Promise<void>
  updateProfile: (updates: Partial<RiskProfile>) => Promise<void>
}

// Simulate a local store for demo purposes
const LOCAL_PROFILE_KEY = 'm1_risk_profile'

function loadLocalProfile(): RiskProfile | null {
  try {
    const raw = localStorage.getItem(LOCAL_PROFILE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function saveLocalProfile(profile: RiskProfile): void {
  try {
    localStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify(profile))
  } catch {
    // ignore
  }
}

export const useRiskProfileStore = create<RiskProfileStore>((set, get) => ({
  profile: null,
  profileStatus: 'none',
  isFetchingProfile: false,
  lastSyncedAt: null,

  setProfile: (profile) => {
    saveLocalProfile(profile)
    set({ profile, profileStatus: 'loaded', lastSyncedAt: new Date().toISOString() })
  },

  clearProfile: () => {
    localStorage.removeItem(LOCAL_PROFILE_KEY)
    set({ profile: null, profileStatus: 'none', lastSyncedAt: null })
  },

  setStatus: (status) => set({ profileStatus: status }),

  fetchProfile: async () => {
    set({ isFetchingProfile: true })
    // Simulate async fetch — replace with real API call
    await new Promise((r) => setTimeout(r, 300))
    const local = loadLocalProfile()
    set({
      profile: local,
      profileStatus: local ? 'loaded' : 'none',
      isFetchingProfile: false,
      lastSyncedAt: new Date().toISOString(),
    })
  },

  saveProfile: async (profile) => {
    // Simulate async POST — replace with real API call
    await new Promise((r) => setTimeout(r, 400))
    get().setProfile(profile)
  },

  updateProfile: async (updates) => {
    const current = get().profile
    if (!current) return
    const updated: RiskProfile = {
      ...current,
      ...updates,
      profileVersion: current.profileVersion + 1,
      lastUpdatedAt: new Date().toISOString(),
    }
    await get().saveProfile(updated)
  },
}))
