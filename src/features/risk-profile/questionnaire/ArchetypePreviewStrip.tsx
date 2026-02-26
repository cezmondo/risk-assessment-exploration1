// src/features/risk-profile/questionnaire/ArchetypePreviewStrip.tsx

import { ARCHETYPES, ARCHETYPE_ORDER } from '../../../constants/archetypes'
import { ArchetypePreviewItem } from './ArchetypePreviewItem'
import type { ArchetypeId } from '../../../types/riskProfile'

interface ArchetypePreviewStripProps {
  trendingArchetypeId: ArchetypeId | null
}

export function ArchetypePreviewStrip({ trendingArchetypeId }: ArchetypePreviewStripProps) {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-xs font-semibold text-navy/50 uppercase tracking-wider px-1 mb-1">
        Where are you heading?
      </p>
      <div className="flex flex-col gap-0.5">
        {ARCHETYPE_ORDER.map((id) => (
          <ArchetypePreviewItem
            key={id}
            archetype={ARCHETYPES[id]}
            status={trendingArchetypeId === id ? 'trending' : 'inactive'}
          />
        ))}
      </div>
      <p className="text-xs text-navy/40 px-1 mt-2 leading-snug">
        Your profile is revealed at the end
      </p>
    </div>
  )
}
