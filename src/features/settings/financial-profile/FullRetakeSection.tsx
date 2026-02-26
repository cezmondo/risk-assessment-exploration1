// src/features/settings/financial-profile/FullRetakeSection.tsx

export function FullRetakeSection({ onRetake }: { onRetake: () => void }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="border-t border-slate-border" />
      <div className="flex flex-col gap-2 py-2">
        <p className="text-xs text-navy/40 leading-relaxed">
          Only recommended if your financial situation has fundamentally changed — like retirement, a major inheritance, or a career change.
        </p>
        <button
          type="button"
          onClick={onRetake}
          className="self-start text-xs text-navy/50 hover:text-navy transition-colors font-medium underline-offset-2 hover:underline focus:outline-none"
        >
          Retake full assessment ↗
        </button>
      </div>
    </div>
  )
}
