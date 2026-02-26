// src/features/chat/SuggestedPromptBar.tsx

import { SUGGESTED_PROMPTS } from '../../constants/suggestedPrompts.config'
import type { ArchetypeId } from '../../types/riskProfile'

interface SuggestedPromptBarProps {
  onSelectPrompt: (prompt: string) => void
  archetypeId: ArchetypeId | null
}

export function SuggestedPromptBar({ onSelectPrompt, archetypeId }: SuggestedPromptBarProps) {
  const key = archetypeId ?? 'no_profile'
  const prompts = SUGGESTED_PROMPTS[key] ?? SUGGESTED_PROMPTS['no_profile']

  return (
    <div className="flex flex-col gap-1.5 px-4 pb-1">
      <p className="text-xs text-navy/40 font-medium">Ask me about...</p>
      <div className="flex flex-col gap-1.5">
        {prompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => onSelectPrompt(prompt)}
            className="w-full text-left px-3.5 py-2 rounded-xl border border-navy/20 text-navy text-xs font-medium hover:border-teal hover:text-teal transition-colors focus:outline-none"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  )
}
