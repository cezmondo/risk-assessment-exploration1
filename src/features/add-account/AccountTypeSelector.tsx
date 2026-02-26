// src/features/add-account/AccountTypeSelector.tsx

const ACCOUNT_TYPES = [
  { id: 'brokerage', emoji: '📈', name: 'Individual Brokerage', description: 'Invest with no annual contribution limits.' },
  { id: 'roth_ira', emoji: '🏦', name: 'Roth IRA', description: 'Tax-free growth on after-tax contributions.' },
  { id: 'traditional_ira', emoji: '📊', name: 'Traditional IRA', description: 'Tax-deferred growth on pre-tax contributions.' },
  { id: 'joint', emoji: '👥', name: 'Joint Account', description: 'Invest together with a partner.' },
]

interface AccountTypeSelectorProps {
  onSelect: (accountType: string) => void
  onBack: () => void
}

export function AccountTypeSelector({ onSelect, onBack }: AccountTypeSelectorProps) {
  return (
    <div className="min-h-screen bg-slate-card flex flex-col">
      <header className="bg-white border-b border-slate-border px-5 py-4 flex items-center gap-3 flex-shrink-0">
        <button type="button" onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-slate-card transition-colors" aria-label="Go back">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M11 14L6 9l5-5" stroke="#0d1f3c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span className="text-base font-semibold text-navy">Add account</span>
      </header>

      <main className="flex-1 px-5 py-8 max-w-lg mx-auto w-full">
        <h1 className="text-2xl font-bold text-navy mb-2">What type of account?</h1>
        <p className="text-sm text-navy/60 mb-6">Choose an account type to get started.</p>

        <div className="flex flex-col gap-3">
          {ACCOUNT_TYPES.map(({ id, emoji, name, description }) => (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              className="w-full bg-white rounded-2xl shadow-card p-5 flex items-center gap-4 hover:border-teal border-2 border-transparent transition-colors text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
            >
              <span className="text-2xl leading-none flex-shrink-0" role="img" aria-label={name}>{emoji}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-navy group-hover:text-teal transition-colors">{name}</p>
                <p className="text-xs text-navy/50 leading-snug mt-0.5">{description}</p>
              </div>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0 text-navy/30 group-hover:text-teal transition-colors" aria-hidden="true">
                <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </div>
      </main>
    </div>
  )
}
