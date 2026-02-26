// src/features/risk-profile/questionnaire/ProgressIndicator.tsx

interface ProgressIndicatorProps {
  current: number
  total: number
}

export function ProgressIndicator({ current, total }: ProgressIndicatorProps) {
  return (
    <div
      className="flex items-center gap-1.5"
      role="progressbar"
      aria-valuenow={current}
      aria-valuemin={1}
      aria-valuemax={total}
    >
      {Array.from({ length: total }, (_, i) => {
        const index = i + 1
        const isCompleted = index < current
        const isCurrent = index === current
        const isUpcoming = index > current

        return (
          <div key={i} className="flex items-center">
            {i > 0 && (
              <div
                className="h-px mx-0.5 transition-all duration-500"
                style={{ width: '16px', backgroundColor: isCompleted ? '#00b09b' : '#d1d5db' }}
              />
            )}
            <div
              className="transition-all duration-300 rounded-full flex-shrink-0"
              style={{
                width: isCurrent ? '10px' : '8px',
                height: isCurrent ? '10px' : '8px',
                backgroundColor: isCurrent ? '#0d1f3c' : isCompleted ? '#00b09b' : 'transparent',
                border: isUpcoming ? '1.5px solid #d1d5db' : 'none',
                boxShadow: isCurrent ? '0 0 0 2px rgba(13,31,60,0.15)' : 'none',
              }}
            />
          </div>
        )
      })}
    </div>
  )
}
