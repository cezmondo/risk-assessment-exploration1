// src/features/settings/financial-profile/sheets/BeforeAfterAdviceComparison.tsx

import type { RiskProfile } from '../../../../types/riskProfile'
import { ARCHETYPES } from '../../../../constants/archetypes'

const AFTER_SNIPPETS: Record<string, string> = {
  steady_protector: 'Given your preference for stability and limited capacity for short-term losses, I\'d focus on capital preservation — a bonds-heavy allocation with a small equity component for modest long-term growth.',
  balanced_optimizer: 'Given your balanced risk profile and medium-term horizon, a 55/35/10 split across equities, bonds, and alternatives is well-suited. Quarterly rebalancing keeps you on track without over-trading.',
  growth_seeker: 'With your longer horizon and strong growth need, lean into a globally diversified equity portfolio. Your timeline gives you room to absorb volatility — exactly when compounding works most powerfully.',
  strategic_maximizer: 'With your strong balance sheet and high capacity, consider a high-equity core supplemented by alternatives for decorrelation. Private credit or infrastructure can reduce volatility without sacrificing returns.',
}

const BEFORE_SNIPPET = 'Here\'s a balanced mix of stocks and bonds suitable for moderate risk profiles. This generic allocation provides reasonable diversification without being too aggressive or conservative.'

export function BeforeAfterAdviceComparison({ profile, onDone }: { profile: RiskProfile; onDone: () => void }) {
  const archetype = ARCHETYPES[profile.archetypeId]
  const afterSnippet = AFTER_SNIPPETS[profile.archetypeId] ?? AFTER_SNIPPETS['balanced_optimizer']

  return (
    <div className="flex flex-col gap-5 px-6 py-6">
      <div className="text-center">
        <h2 className="text-lg font-bold text-navy">See the difference</h2>
        <p className="text-xs text-navy/50 mt-1">How your profile refines M1 Intelligence</p>
      </div>

      <div className="flex flex-col gap-3">
        <div className="bg-slate-card rounded-2xl p-4 border border-slate-border">
          <p className="text-xs font-semibold text-navy/40 uppercase tracking-wider mb-2">Before</p>
          <p className="text-sm text-navy/70 leading-relaxed">{BEFORE_SNIPPET}</p>
        </div>

        <div className="rounded-2xl p-4" style={{ backgroundColor: `${archetype.color}10`, border: `1px solid ${archetype.color}25` }}>
          <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: archetype.color }}>After · {archetype.name}</p>
          <p className="text-sm text-navy leading-relaxed">{afterSnippet}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onDone}
        className="w-full py-3.5 px-6 rounded-2xl bg-navy text-white font-semibold hover:bg-navy-light transition-colors"
      >
        Done
      </button>
    </div>
  )
}
