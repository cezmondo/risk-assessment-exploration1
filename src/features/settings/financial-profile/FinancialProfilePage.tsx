// src/features/settings/financial-profile/FinancialProfilePage.tsx

import { useState } from 'react'
import { useRiskProfileStore } from '../../../store/riskProfileStore'
import { useUIStore } from '../../../store/uiStore'
import { ARCHETYPES } from '../../../constants/archetypes'
import { AppLayout } from '../../layout/AppLayout'
import { ProfileCard } from './ProfileCard'
import { ProfileActionButtons } from './ProfileActionButtons'
import { AllocationSummaryCard } from './AllocationSummaryCard'
import { FullRetakeSection } from './FullRetakeSection'
import { RefineProfileSheet } from './sheets/RefineProfileSheet'
import { UpdateProfileSheet } from './sheets/UpdateProfileSheet'
import { useNavigate } from 'react-router-dom'
import type { RiskProfile } from '../../../types/riskProfile'

const ADVICE_PREVIEWS: Record<string, string> = {
  steady_protector: 'Your conservative profile means I prioritise capital preservation in my suggestions. I\'ll focus on high-quality bonds and stable dividend equities.',
  balanced_optimizer: 'With your balanced profile, I\'ll tailor recommendations to balance growth and stability — rebalancing strategies, moderate equity tilts, and bond laddering.',
  growth_seeker: 'Your growth-oriented profile means I lean into long-horizon strategies — global equity diversification, sector tilts, and compound-growth focus.',
  strategic_maximizer: 'Your maximiser profile unlocks the full range of strategies — high-equity cores, alternatives for decorrelation, and sophisticated rebalancing approaches.',
}

export function FinancialProfilePage() {
  const navigate = useNavigate()
  const { profile, updateProfile } = useRiskProfileStore()
  const { showToast, openIntelligencePanel } = useUIStore()
  const [refineOpen, setRefineOpen] = useState(false)
  const [updateOpen, setUpdateOpen] = useState(false)

  const archetype = profile ? ARCHETYPES[profile.archetypeId] : null
  const advicePreview = profile ? ADVICE_PREVIEWS[profile.archetypeId] : null

  const handleRefineComplete = async (updatedProfile: RiskProfile) => {
    await updateProfile(updatedProfile)
    setRefineOpen(false)
    showToast('Profile refined! M1 Intelligence has been updated.')
  }

  const handleUpdateComplete = async (updatedProfile: RiskProfile) => {
    await updateProfile(updatedProfile)
    setUpdateOpen(false)
    showToast('Profile updated!')
  }

  const handleRetake = () => {
    navigate('/risk-profile/questionnaire?entryPoint=settings-retake&returnTo=/settings/financial-profile&mode=retake')
  }

  return (
    <AppLayout>
      {/* Top bar */}
      <header className="flex-shrink-0 flex items-center px-8 py-5 border-b border-slate-border bg-white">
        <span className="text-base font-semibold text-navy">Financial Profile</span>
      </header>

      {/* Scrollable content */}
      <main className="flex-1 overflow-y-auto bg-slate-card">
        <div className="px-8 py-6 flex flex-col gap-5 max-w-lg">
          <p className="text-sm text-navy/60 leading-relaxed -mt-1">
            Your profile powers personalised advice in M1 Intelligence.
          </p>

          {!profile ? (
            <div className="bg-white rounded-3xl shadow-card p-8 flex flex-col items-center gap-4 text-center">
              <span className="text-4xl">🛡️</span>
              <div>
                <p className="text-lg font-bold text-navy">No profile yet</p>
                <p className="text-sm text-navy/60 mt-1 leading-relaxed">Complete your risk profile to unlock personalised advice from M1 Intelligence.</p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/risk-profile/questionnaire?entryPoint=settings-retake&returnTo=/settings/financial-profile&mode=core')}
                className="w-full py-3.5 px-6 rounded-2xl bg-navy text-white font-semibold hover:bg-navy-light transition-colors"
              >
                Start assessment
              </button>
            </div>
          ) : (
            <>
              <ProfileCard profile={profile} />
              <ProfileActionButtons
                completionDepth={profile.completionDepth}
                onRefine={() => setRefineOpen(true)}
                onUpdate={() => setUpdateOpen(true)}
              />
              {profile.allocation && <AllocationSummaryCard allocation={profile.allocation} />}

              {/* M1 Intelligence preview */}
              {archetype && advicePreview && (
                <div className="bg-white rounded-3xl shadow-card p-5 flex flex-col gap-3">
                  <p className="text-xs font-semibold text-navy/50 uppercase tracking-wider">How M1 Intelligence sees you</p>
                  <p className="text-sm text-navy/70 leading-relaxed">{advicePreview}</p>
                  <button
                    type="button"
                    onClick={openIntelligencePanel}
                    className="self-start text-sm font-semibold text-teal hover:underline"
                  >
                    Open M1 Intelligence →
                  </button>
                </div>
              )}

              <FullRetakeSection onRetake={handleRetake} />
            </>
          )}
        </div>
      </main>

      {profile && (
        <>
          <RefineProfileSheet
            isOpen={refineOpen}
            onClose={() => setRefineOpen(false)}
            onComplete={handleRefineComplete}
            currentProfile={profile}
          />
          <UpdateProfileSheet
            isOpen={updateOpen}
            onClose={() => setUpdateOpen(false)}
            onComplete={handleUpdateComplete}
            currentProfile={profile}
          />
        </>
      )}
    </AppLayout>
  )
}
