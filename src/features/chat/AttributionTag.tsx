// src/features/chat/AttributionTag.tsx

export function AttributionTag({ label }: { label: string }) {
  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
      style={{ backgroundColor: 'rgba(0,176,155,0.12)', color: '#00b09b', border: '1px solid rgba(0,176,155,0.2)' }}
    >
      {label}
    </span>
  )
}
