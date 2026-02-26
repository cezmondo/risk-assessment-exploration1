// src/features/risk-profile/questionnaire/QuestionLayout.tsx

import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'

interface QuestionLayoutProps {
  leftContent: ReactNode
  rightContent: ReactNode
}

export function QuestionLayout({ leftContent, rightContent }: QuestionLayoutProps) {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-slate-card flex flex-col">
      <header className="flex items-center px-6 py-4 bg-white border-b border-slate-border flex-shrink-0">
        <button type="button" onClick={() => navigate('/home')} className="text-xl font-bold text-navy tracking-tight select-none hover:opacity-70 transition-opacity">M1</button>
      </header>

      <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left — questions */}
        <div className="w-full md:w-[55%] overflow-y-auto">
          <div className="px-6 py-8 max-w-xl mx-auto">
            {leftContent}
          </div>
        </div>

        {/* Right — pie + archetype strip */}
        <div className="w-full md:w-[45%] md:overflow-y-auto bg-slate-card border-l border-slate-border">
          <div className="px-6 py-8">
            {rightContent}
          </div>
        </div>
      </main>
    </div>
  )
}
