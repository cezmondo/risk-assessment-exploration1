import { create } from 'zustand'
import type { ChatMessage } from '../types/riskProfile'
import { v4 as uuid } from '../utils/uuid'

const DISMISS_KEY = 'm1_ftue_dismiss_count'

interface ChatStore {
  messages: ChatMessage[]
  hasSentFirstMessage: boolean
  ftuePromptDismissCount: number
  ftuePromptShown: boolean
  postRefinementInsightShown: boolean
  isTyping: boolean

  addMessage: (msg: Omit<ChatMessage, 'id' | 'timestamp'>) => void
  setTyping: (typing: boolean) => void
  markFirstMessageSent: () => void
  markFtuePromptShown: () => void
  dismissFtuePrompt: () => void
  markPostRefinementInsightShown: () => void
  clearMessages: () => void
}

function loadDismissCount(): number {
  try {
    return parseInt(localStorage.getItem(DISMISS_KEY) || '0', 10)
  } catch {
    return 0
  }
}

function saveDismissCount(count: number): void {
  try {
    localStorage.setItem(DISMISS_KEY, String(count))
  } catch {
    // ignore
  }
}

export const useChatStore = create<ChatStore>((set, get) => ({
  messages: [],
  hasSentFirstMessage: false,
  ftuePromptDismissCount: loadDismissCount(),
  ftuePromptShown: false,
  postRefinementInsightShown: false,
  isTyping: false,

  addMessage: (msg) => {
    const full: ChatMessage = {
      ...msg,
      id: uuid(),
      timestamp: new Date().toISOString(),
    }
    set((state) => ({ messages: [...state.messages, full] }))
  },

  setTyping: (typing) => set({ isTyping: typing }),

  markFirstMessageSent: () => set({ hasSentFirstMessage: true }),

  markFtuePromptShown: () => set({ ftuePromptShown: true }),

  dismissFtuePrompt: () => {
    const count = get().ftuePromptDismissCount + 1
    saveDismissCount(count)
    set({ ftuePromptDismissCount: count, ftuePromptShown: false })
  },

  markPostRefinementInsightShown: () => set({ postRefinementInsightShown: true }),

  clearMessages: () => set({ messages: [], hasSentFirstMessage: false, ftuePromptShown: false }),
}))
