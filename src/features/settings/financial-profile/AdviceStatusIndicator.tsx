// src/features/settings/financial-profile/AdviceStatusIndicator.tsx

export function AdviceStatusIndicator({ isActive }: { isActive: boolean }) {
  return (
    <div
      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
      style={{
        backgroundColor: isActive ? 'rgba(0,176,155,0.1)' : 'rgba(156,163,175,0.15)',
        color: isActive ? '#00b09b' : '#6b7280',
      }}
    >
      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: isActive ? '#00b09b' : '#9ca3af' }} />
      {isActive ? 'Advice active' : 'General info only'}
    </div>
  )
}
