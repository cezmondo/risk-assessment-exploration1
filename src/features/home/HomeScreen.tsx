// src/features/home/HomeScreen.tsx

import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useRiskProfileStore } from '../../store/riskProfileStore'
import { useQuestionnaireSessionStore } from '../../store/questionnaireSessionStore'
import { useUIStore } from '../../store/uiStore'
import { ARCHETYPES } from '../../constants/archetypes'
import { AppLayout } from '../layout/AppLayout'
import { ProjectedNetWorthCard } from '../projected-net-worth/ProjectedNetWorthCard'

export function HomeScreen() {
  const navigate = useNavigate()
  const location = useLocation()
  const { profile } = useRiskProfileStore()
  const { clearSession } = useQuestionnaireSessionStore()
  const { openIntelligencePanel } = useUIStore()
  const archetype = profile ? ARCHETYPES[profile.archetypeId] : null

  // When arriving from reveal "Back to home", clear questionnaire session after we've left the reveal screen
  useEffect(() => {
    const state = location.state as { clearQuestionnaireSession?: boolean } | null
    if (state?.clearQuestionnaireSession) {
      clearSession()
      navigate('/home', { replace: true, state: {} })
    }
  }, [location.state, clearSession, navigate])

  return (
    <AppLayout>
      {/* Top bar */}
      <header className="flex-shrink-0 flex items-center px-8 py-5 border-b border-slate-border bg-white">
        <div>
          <h1 className="text-xl font-bold text-navy">Good morning</h1>
          <p className="text-sm text-navy/40 mt-0.5">Here's your financial overview</p>
        </div>
      </header>

      {/* Scrollable content */}
      <main className="flex-1 overflow-y-scroll px-8 py-7 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col gap-6">

          {/* ── Row 1: Projected net worth (Plan §12 Home Module) ── */}
          <ProjectedNetWorthCard />

          {/* ── Assets & Liabilities ── */}
          <div className="grid grid-cols-2 gap-8">

            {/* Assets */}
            <div className="flex flex-col gap-3">
              <p className="text-sm font-medium text-navy/70 mb-1">Assets</p>

              {/* Earn row */}
              <button
                type="button"
                onClick={() => navigate('/earn')}
                className="flex items-center gap-4 px-5 py-4 rounded-xl border border-slate-border bg-white hover:bg-slate-card/40 transition-colors text-left"
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #2C426D 0%, #2A7DA7 100%)' }}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <rect x="2.5" y="4" width="13" height="10" rx="2" stroke="white" strokeWidth="1.3" />
                    <circle cx="9" cy="9" r="2.5" stroke="white" strokeWidth="1.3" />
                    <path d="M2.5 7h1M2.5 11h1M14.5 7h1M14.5 11h1" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-navy flex-1">Earn</span>
                <span className="text-sm font-medium text-navy tabular-nums">$562,671.00</span>
              </button>

              {/* Invest row */}
              <button
                type="button"
                onClick={() => navigate('/invest')}
                className="flex items-center gap-4 px-5 py-4 rounded-xl border border-slate-border bg-white hover:bg-slate-card/40 transition-colors text-left"
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #2C426D 0%, #2A7DA7 100%)' }}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M9 9L9 2.5A6.5 6.5 0 1 1 2.5 9H9Z" fill="white" fillOpacity="0.9" />
                    <path d="M9 9L15.5 9A6.5 6.5 0 0 1 9 15.5V9Z" fill="white" fillOpacity="0.4" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-navy">Invest</p>
                  <p className="text-xs text-navy/40 mt-0.5">Pending trades</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-navy tabular-nums">$0.00</p>
                </div>
              </button>

              {/* Add external assets */}
              <button
                type="button"
                className="flex items-center gap-4 px-5 py-4 rounded-xl border border-slate-border bg-white hover:bg-slate-card/40 transition-colors text-left"
              >
                <div className="w-9 h-9 rounded-xl border border-slate-border flex items-center justify-center flex-shrink-0">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1v12M1 7h12" stroke="#0d1f3c" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-navy">Add external assets</p>
                  <p className="text-xs text-navy/40 mt-0.5">Assets you hold outside M1 to complete your balance sheet</p>
                </div>
              </button>
            </div>

            {/* Liabilities */}
            <div className="flex flex-col gap-3">
              <p className="text-sm font-medium text-navy/70 mb-1">Liabilities</p>

              {/* Borrow row */}
              <button
                type="button"
                onClick={() => navigate('/borrow')}
                className="flex items-center gap-4 px-5 py-4 rounded-xl border border-slate-border bg-white hover:bg-slate-card/40 transition-colors text-left"
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #2C426D 0%, #2A7DA7 100%)' }}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <circle cx="9" cy="6" r="3" fill="white" fillOpacity="0.9" />
                    <path d="M3 15c0-3.314 2.686-5 6-5s6 1.686 6 5" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
                    <path d="M1 12l3 1.5" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-navy flex-1">Borrow</span>
                <span className="text-sm font-medium text-navy tabular-nums">$0.00</span>
              </button>

              {/* Add external liabilities */}
              <button
                type="button"
                className="flex items-center gap-4 px-5 py-4 rounded-xl border border-slate-border bg-white hover:bg-slate-card/40 transition-colors text-left"
              >
                <div className="w-9 h-9 rounded-xl border border-slate-border flex items-center justify-center flex-shrink-0">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1v12M1 7h12" stroke="#0d1f3c" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-navy">Add external liabilities</p>
                  <p className="text-xs text-navy/40 mt-0.5">Debts you hold outside M1 to see your full financial picture.</p>
                </div>
              </button>
            </div>

          </div>

          {/* ── Row 2: Two cards ── */}
          <div className="grid grid-cols-2 gap-5">

            {/* M1 Intelligence */}
            <div
              className="rounded-2xl p-6 flex flex-col gap-4"
              style={{
                background: profile
                  ? 'linear-gradient(145deg, #0d3d38 0%, #007a6d 100%)'
                  : 'white',
                border: profile ? 'none' : '1px solid #e2e8f0',
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: profile ? 'rgba(255,255,255,0.15)' : '#0d1f3c12' }}
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M12 7c0 2.761-2.239 5-5 5a4.97 4.97 0 01-2.5-.67L2 12l.67-2.5A4.97 4.97 0 012 7c0-2.761 2.239-5 5-5s5 2.239 5 5z" stroke={profile ? 'white' : '#0d1f3c'} strokeWidth="1.4" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <p className="font-semibold text-sm" style={{ color: profile ? 'white' : '#0d1f3c' }}>M1 Intelligence</p>
                </div>
                {profile && (
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/15 text-white/80 uppercase tracking-wider">
                    Active
                  </span>
                )}
              </div>

              <p className="text-xs leading-relaxed flex-1" style={{ color: profile ? 'rgba(255,255,255,0.6)' : 'rgba(13,31,60,0.5)' }}>
                {profile && archetype
                  ? `Personalised for your ${archetype.name} profile. Ask me anything about your investments.`
                  : 'Complete your risk profile to unlock advice tailored to your financial situation.'}
              </p>

              <button
                type="button"
                onClick={openIntelligencePanel}
                className="w-full py-2.5 rounded-xl font-semibold text-sm transition-colors"
                style={profile
                  ? { backgroundColor: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.15)' }
                  : { backgroundColor: '#0d1f3c', color: 'white', border: 'none' }
                }
              >
                Open Intelligence →
              </button>
            </div>

            {/* Risk profile */}
            <div className="bg-white border border-slate-border rounded-2xl p-6 flex flex-col gap-5">
              <p className="text-sm font-semibold text-navy">Risk profile</p>

              {profile && archetype ? (
                <div className="flex flex-col gap-4 flex-1">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                      style={{ backgroundColor: `${archetype.color}15` }}
                    >
                      {archetype.emoji}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-navy">{archetype.name}</p>
                      <p className="text-xs text-navy/50 leading-snug mt-0.5">{archetype.tagline}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-navy/40">Profile completeness</span>
                      <span className="font-semibold text-navy">
                        {profile.completionDepth === 'core' ? '40%' : profile.completionDepth === 'refined' ? '70%' : '100%'}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-card overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: profile.completionDepth === 'core' ? '40%' : profile.completionDepth === 'refined' ? '70%' : '100%',
                          backgroundColor: archetype.color,
                        }}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/settings/financial-profile')}
                    className="mt-auto text-xs font-semibold text-teal hover:underline text-left"
                  >
                    Manage profile →
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center flex-1 gap-3 py-2 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-slate-card flex items-center justify-center">
                    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                      <path d="M11 3L4 7v5c0 4 3.134 7.748 7 8.5C14.866 19.748 18 16 18 12V7l-7-4z" stroke="#0d1f3c" strokeWidth="1.6" strokeOpacity="0.4" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy">No profile yet</p>
                    <p className="text-xs text-navy/40 mt-0.5 leading-relaxed">Complete the assessment<br />to unlock personalised advice</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/risk-profile/questionnaire?entryPoint=home&mode=core')}
                    className="px-4 py-2 rounded-xl bg-navy text-white text-xs font-semibold hover:bg-navy-light transition-colors"
                  >
                    Start assessment
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      </main>
    </AppLayout>
  )
}
