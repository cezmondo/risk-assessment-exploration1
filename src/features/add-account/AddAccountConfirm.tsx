// src/features/add-account/AddAccountConfirm.tsx

import { useNavigate, useSearchParams } from 'react-router-dom'
import { useRiskProfileStore } from '../../store/riskProfileStore'
import { ARCHETYPES } from '../../constants/archetypes'

const ACCOUNT_LABELS: Record<string, string> = {
  brokerage: 'Individual Brokerage',
  roth_ira: 'Roth IRA',
  traditional_ira: 'Traditional IRA',
  joint: 'Joint Account',
}

export function AddAccountConfirm() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { profile } = useRiskProfileStore()
  const accountType = searchParams.get('accountType') ?? 'brokerage'
  const accountLabel = ACCOUNT_LABELS[accountType] ?? accountType
  const archetype = profile ? ARCHETYPES[profile.archetypeId] : null

  return (
    <div className="min-h-screen bg-slate-card flex flex-col items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-card p-8 w-full max-w-sm flex flex-col items-center gap-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-teal/10 flex items-center justify-center">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M6 16l7 7 13-14" stroke="#00b09b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold text-navy">You're all set!</h1>
          <p className="text-sm text-navy/60 leading-relaxed">
            Your <strong className="text-navy">{accountLabel}</strong> account is ready to open.
            {archetype && (
              <> Your <strong style={{ color: archetype.color }}>{archetype.name}</strong> profile will guide your investment strategy.</>
            )}
          </p>
        </div>

        <div className="flex flex-col gap-2.5 w-full">
          <button
            type="button"
            onClick={() => navigate('/home')}
            className="w-full py-3.5 px-6 rounded-2xl bg-navy text-white font-semibold hover:bg-navy-light transition-colors"
          >
            Open {accountLabel} account
          </button>
          <button
            type="button"
            onClick={() => navigate('/home')}
            className="text-sm text-navy/50 hover:text-navy transition-colors"
          >
            Back to home
          </button>
        </div>
      </div>
    </div>
  )
}
