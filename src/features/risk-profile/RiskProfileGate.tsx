// src/features/risk-profile/RiskProfileGate.tsx

import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useRiskProfileStore } from '../../store/riskProfileStore'

interface RiskProfileGateProps {
  children: ReactNode
  requireProfile?: boolean
}

export function RiskProfileGate({ children, requireProfile = true }: RiskProfileGateProps) {
  const navigate = useNavigate()
  const { profile } = useRiskProfileStore()

  if (requireProfile && !profile) {
    return (
      <div className="min-h-screen bg-slate-card flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-card p-8 w-full max-w-sm flex flex-col items-center gap-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-navy/8 flex items-center justify-center text-3xl">
            🛡️
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-bold text-navy">Complete your risk profile</h2>
            <p className="text-sm text-navy/60 leading-relaxed">
              Before proceeding, we need to understand your risk profile to provide personalised advice.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/risk-profile/questionnaire?entryPoint=add-account&returnTo=/home&mode=core')}
            className="w-full py-3.5 px-6 rounded-2xl bg-navy text-white font-semibold hover:bg-navy-light transition-colors"
          >
            Start assessment
          </button>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
