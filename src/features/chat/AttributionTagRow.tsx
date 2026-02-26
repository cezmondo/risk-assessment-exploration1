// src/features/chat/AttributionTagRow.tsx

import { AttributionTag } from './AttributionTag'
import type { AttributionTag as AttributionTagType } from '../../types/riskProfile'

export function AttributionTagRow({ tags }: { tags: AttributionTagType[] }) {
  if (!tags.length) return null
  return (
    <div className="flex flex-wrap gap-1.5 mt-1.5">
      {tags.map((tag) => (
        <AttributionTag key={tag.tagId} label={tag.label} />
      ))}
    </div>
  )
}
