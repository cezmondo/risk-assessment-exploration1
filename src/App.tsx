import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useRiskProfileStore } from './store/riskProfileStore'

// Features
import { HomeScreen } from './features/home/HomeScreen'
import { AddAccountFlowContainer } from './features/add-account/AddAccountFlowContainer'
import { AddAccountConfirm } from './features/add-account/AddAccountConfirm'
import { RiskQuestionnaire } from './features/risk-profile/questionnaire/RiskQuestionnaire'
import { ArchetypeRevealScreen } from './features/risk-profile/reveal/ArchetypeRevealScreen'
import { ChatContainer } from './features/chat/ChatContainer'
import { FinancialProfilePage } from './features/settings/financial-profile/FinancialProfilePage'
import { ProjectedNetWorthPage } from './features/projected-net-worth/ProjectedNetWorthPage'

// Shared
import { Toast } from './shared/components/Toast'

function AppRoutes() {
  const { fetchProfile } = useRiskProfileStore()

  useEffect(() => {
    fetchProfile()
  }, [fetchProfile])

  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<HomeScreen />} />

        {/* Add account */}
        <Route path="/add-account" element={<AddAccountFlowContainer />} />
        <Route path="/add-account/confirm" element={<AddAccountConfirm />} />

        {/* Risk profile */}
        <Route path="/risk-profile/questionnaire" element={<RiskQuestionnaire />} />
        <Route path="/risk-profile/reveal" element={<ArchetypeRevealScreen />} />

        {/* Chat */}
        <Route path="/chat" element={<ChatContainer />} />

        {/* Settings */}
        <Route path="/settings/financial-profile" element={<FinancialProfilePage />} />

        {/* Projected net worth (Plan §12) */}
        <Route path="/projected-net-worth" element={<ProjectedNetWorthPage />} />

        {/* Placeholder routes */}
        {['/invest', '/earn', '/borrow', '/research'].map((path) => (
          <Route key={path} path={path} element={
            <div className="min-h-screen flex items-center justify-center bg-slate-card">
              <p className="text-navy/40 text-sm capitalize">{path.slice(1)} — coming soon</p>
            </div>
          } />
        ))}

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>

      <Toast />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
