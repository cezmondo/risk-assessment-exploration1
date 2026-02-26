// src/features/risk-profile/reveal/ArchetypeReferenceList.tsx

import { ARCHETYPES, ARCHETYPE_ORDER } from '../../../constants/archetypes'
import type { ArchetypeId } from '../../../types/riskProfile'

export function ArchetypeReferenceList({ currentArchetypeId }: { currentArchetypeId: ArchetypeId }) {
  return (
    <div className="bg-white rounded-3xl shadow-card overflow-hidden">
      {ARCHETYPE_ORDER.map((id, index) => {
        const archetype = ARCHETYPES[id]
        const isCurrent = id === currentArchetypeId
        const isLast = index === ARCHETYPE_ORDER.length - 1
        return (
          <div key={id}>
            <div
              className="flex items-center gap-3 px-5 py-4"
              style={{ opacity: isCurrent ? 1 : 0.35 }}
            >
              <span className="text-2xl leading-none select-none" role="img" aria-label={archetype.name}>
                {archetype.emoji}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold leading-tight" style={{ color: isCurrent ? archetype.color : '#0d1f3c' }}>
                  {archetype.name}
                </p>
                <p className="text-xs text-navy/50 leading-snug mt-0.5 truncate">{archetype.tagline}</p>
              </div>
              {isCurrent && (
                <span className="flex-shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold bg-teal text-white">
                  You
                </span>
              )}
            </div>
            {!isLast && <div className="border-b border-slate-border mx-5" />}
          </div>
        )
      })}
    </div>
  )
}
