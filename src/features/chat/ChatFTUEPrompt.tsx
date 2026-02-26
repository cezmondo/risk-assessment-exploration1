// src/features/chat/ChatFTUEPrompt.tsx

interface ChatFTUEPromptProps {
  onStart: () => void
  onDismiss: () => void
}

export function ChatFTUEPrompt({ onStart, onDismiss }: ChatFTUEPromptProps) {
  return (
    <div className="mx-4 my-2 border-l-4 border-teal bg-white rounded-2xl shadow-card p-5 flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <p className="text-sm font-semibold text-navy">Before I give you personalised advice...</p>
        <p className="text-xs text-navy/60 leading-relaxed">
          To unlock advice tailored to your situation, I need to understand your risk profile. It takes about 2 minutes.
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={onStart}
          className="w-full py-2.5 px-4 rounded-xl bg-teal text-white font-semibold text-sm hover:bg-teal-dark transition-colors focus:outline-none"
        >
          Start my risk assessment
        </button>
        <button
          type="button"
          onClick={onDismiss}
          className="w-full py-2 px-4 rounded-xl text-navy/50 text-sm hover:text-navy transition-colors focus:outline-none"
        >
          Maybe later
        </button>
      </div>
    </div>
  )
}
