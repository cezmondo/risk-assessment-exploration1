// src/features/layout/AppLayout.tsx

import { type ReactNode, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useUIStore } from '../../store/uiStore'
import { useRiskProfileStore } from '../../store/riskProfileStore'
import { IntelligencePanel } from '../chat/IntelligencePanel'

function DebugReset() {
  const { clearProfile } = useRiskProfileStore()
  const handleReset = () => {
    clearProfile()
    sessionStorage.clear()
    window.location.reload()
  }
  return (
    <button
      type="button"
      onClick={handleReset}
      className="text-[10px] text-navy/20 hover:text-red-400 transition-colors px-2 pt-2 text-left"
    >
      ↺ reset
    </button>
  )
}

const NAV_ITEMS = [
  {
    label: 'Home',
    path: '/home',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 9.5L10 3l7 6.5V17a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: 'Earn',
    path: '/earn',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10 6.5v1.25M10 12.25V13.5M8 8.75C8 7.784 8.895 7 10 7s2 .784 2 1.75c0 .966-.895 1.75-2 1.75S8 11.466 8 12.432c0 .966.895 1.75 2 1.75s2-.784 2-1.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Invest',
    path: '/invest',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 14l4.5-5 3.5 3 4-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: 'Borrow',
    path: '/borrow',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M4 7h12M4 10h8M4 13h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="3" y="4" width="14" height="13" rx="2" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    label: 'Research',
    path: '/research',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M13.5 13.5l3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
]

interface AppLayoutProps {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const { intelligencePanelOpen, toggleIntelligencePanel, closeIntelligencePanel } = useUIStore()
  const [investExpanded, setInvestExpanded] = useState(false)

  return (
    <div className="flex h-screen w-full bg-white overflow-hidden">

      {/* ── Sidebar ── */}
      <aside className="flex flex-col w-56 flex-shrink-0 bg-white border-r border-slate-border py-6">
        {/* Logo */}
        <div className="px-6 mb-6">
          <button type="button" onClick={() => navigate('/home')} className="text-2xl font-bold text-navy tracking-tight select-none hover:opacity-70 transition-opacity">
            M1
          </button>
        </div>

        {/* Intelligence CTA */}
        <div className="px-3 mb-4">
          <button
            type="button"
            onClick={toggleIntelligencePanel}
            className="flex items-center gap-2.5 w-full px-3 py-2.5 rounded-xl border-2 text-sm font-semibold transition-colors text-left"
            style={{
              borderColor: intelligencePanelOpen ? '#00b09b' : '#0d1f3c20',
              color: intelligencePanelOpen ? '#00b09b' : '#0d1f3c',
              backgroundColor: intelligencePanelOpen ? '#00b09b08' : 'transparent',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M15.5 9c0 3.59-2.91 6.5-6.5 6.5a6.47 6.47 0 01-3.25-.87L2.5 15.5l.87-3.25A6.47 6.47 0 012.5 9C2.5 5.41 5.41 2.5 9 2.5s6.5 2.91 6.5 6.5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
            M1 Intelligence
          </button>
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-1 px-3 flex-1">
          {NAV_ITEMS.map(({ label, path, icon }) => {
            const isActive = location.pathname === path
            const isInvest = label === 'Invest'

            return (
              <div key={label}>
                <button
                  type="button"
                  onClick={() => {
                    if (isInvest) {
                      setInvestExpanded((v) => !v)
                    } else {
                      navigate(path)
                    }
                  }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors text-left w-full"
                  style={{
                    backgroundColor: isActive ? '#0d1f3c08' : 'transparent',
                    color: isActive ? '#0d1f3c' : '#0d1f3c60',
                  }}
                >
                  {icon}
                  <span className="flex-1">{label}</span>
                  {isInvest && (
                    <svg
                      width="14" height="14" viewBox="0 0 14 14" fill="none"
                      className="transition-transform duration-200"
                      style={{ transform: investExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
                    >
                      <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>

                {isInvest && investExpanded && (
                  <div className="ml-3 mt-1 mb-1">
                    <button
                      type="button"
                      onClick={() => navigate('/add-account')}
                      className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-xs font-semibold transition-colors"
                      style={{ backgroundColor: '#0d1f3c', color: 'white' }}
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M6 1v10M1 6h10" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                      Add account
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        {/* User */}
        <div className="px-4 pt-4 border-t border-slate-border">
          <button
            type="button"
            onClick={() => navigate('/settings/financial-profile')}
            className="flex items-center gap-3 px-2 py-2 w-full rounded-xl hover:bg-slate-card transition-colors text-left"
          >
            <div className="w-8 h-8 rounded-full bg-navy flex items-center justify-center text-white text-xs font-semibold flex-shrink-0 select-none">
              U
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-navy truncate">User</p>
              <p className="text-xs text-navy/40 truncate">Personal</p>
            </div>
          </button>
          <DebugReset />
        </div>
      </aside>

      {/* ── Intelligence panel ── */}
      <div
        className="flex-shrink-0 overflow-hidden transition-all duration-300 ease-in-out"
        style={{ width: intelligencePanelOpen ? 360 : 0 }}
      >
        {intelligencePanelOpen && (
          <div className="h-full" style={{ width: 360 }}>
            <IntelligencePanel onClose={closeIntelligencePanel} />
          </div>
        )}
      </div>

      {/* ── Page content ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {children}
      </div>

    </div>
  )
}
