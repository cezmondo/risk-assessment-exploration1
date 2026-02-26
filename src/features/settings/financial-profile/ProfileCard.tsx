// src/features/settings/financial-profile/ProfileCard.tsx

import { ARCHETYPES } from '../../../constants/archetypes'
import { ArchetypeTag } from '../../../shared/components/ArchetypeTag'
import { CompletenessMeter } from './CompletenessMeter'
import { AdviceStatusIndicator } from './AdviceStatusIndicator'
import type { RiskProfile } from '../../../types/riskProfile'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

export function ProfileCard({ profile }: { profile: RiskProfile }) {
  const archetype = ARCHETYPES[profile.archetypeId]

  return (
    <div className="bg-white rounded-3xl shadow-card p-6 flex flex-col gap-4">
      <div className="flex items-start gap-3">
        <span className="text-4xl leading-none" role="img" aria-label={archetype.name}>{archetype.emoji}</span>
        <div className="flex-1 min-w-0">
          <p className="text-xl font-bold text-navy leading-tight">{archetype.name}</p>
          <p className="text-sm text-navy/60 leading-snug mt-0.5">{archetype.tagline}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <ArchetypeTag label={archetype.toleranceLabel} color={archetype.color} />
        <ArchetypeTag label={archetype.capacityLabel} color={archetype.color} />
      </div>

      <CompletenessMeter percent={profile.completionPercent} />

      <div className="flex items-center justify-between">
        <AdviceStatusIndicator isActive={profile.compliance.personalizedAdviceUnlocked} />
        <p className="text-xs text-navy/40">Updated {formatDate(profile.lastUpdatedAt)}</p>
      </div>
    </div>
  )
}
