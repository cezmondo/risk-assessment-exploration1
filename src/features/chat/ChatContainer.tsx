// src/features/chat/ChatContainer.tsx

import { useRef, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useChatStore } from '../../store/chatStore'
import { useRiskProfileStore } from '../../store/riskProfileStore'
import { ARCHETYPES } from '../../constants/archetypes'
import { ChatMessage } from './ChatMessage'
import { ChatFTUEPrompt } from './ChatFTUEPrompt'
import { SuggestedPromptBar } from './SuggestedPromptBar'
import { ProfileNudgeBanner } from './ProfileNudgeBanner'
import { v4 as uuid } from '../../utils/uuid'
import type { AttributionTag } from '../../types/riskProfile'

function generateAIResponse(userMsg: string, archetypeId: string | null): { content: string; tags: AttributionTag[] } {
  const msgId = uuid()

  if (!archetypeId) {
    return {
      content: `That's a great question. ${userMsg.length > 20 ? 'Based on general principles,' : 'In general,'} diversification is one of the most important concepts in investing — spreading your money across different asset classes reduces your exposure to any single risk. To give you advice specific to your situation, I'd need to understand your risk profile first.`,
      tags: [],
    }
  }

  const archetype = ARCHETYPES[archetypeId as keyof typeof ARCHETYPES]
  const responses: Record<string, string> = {
    steady_protector: `As a ${archetype.name}, your priority is capital preservation. For your question, I'd lean toward approaches that minimise volatility — high-quality bonds and dividend-paying equities with strong balance sheets. The goal is consistent, reliable returns over speculative growth.`,
    balanced_optimizer: `Given your ${archetype.name} profile, you're well-positioned to balance growth and stability. For this, I'd consider a core allocation of 55% equities and 35% bonds, with the remaining 10% in alternatives for diversification. Rebalancing quarterly helps maintain this discipline.`,
    growth_seeker: `Your ${archetype.name} profile means you can tolerate meaningful volatility in exchange for stronger long-term returns. For your question, I'd focus on a globally diversified equity portfolio — think US large caps, international developed markets, and a small tilt toward emerging markets for added growth potential.`,
    strategic_maximizer: `With your ${archetype.name} profile and strong financial foundation, you have access to strategies most investors can't use effectively. For this, consider a high-equity core supplemented by alternatives — private credit or infrastructure can add income and decorrelation without sacrificing expected returns.`,
  }

  const content = responses[archetypeId] ?? responses['balanced_optimizer']
  const tags: AttributionTag[] = [
    {
      tagId: uuid(),
      label: `Personalised for your ${archetype?.name} profile`,
      dimension: 'archetype',
      messageId: msgId,
    },
    {
      tagId: uuid(),
      label: 'Based on your risk tolerance',
      dimension: 'behavioral_tolerance',
      messageId: msgId,
    },
  ]

  return { content, tags }
}

export function ChatContainer() {
  const navigate = useNavigate()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const [inputValue, setInputValue] = useState('')

  const {
    messages,
    hasSentFirstMessage,
    ftuePromptDismissCount,
    ftuePromptShown,
    isTyping,
    addMessage,
    setTyping,
    markFirstMessageSent,
    markFtuePromptShown,
    dismissFtuePrompt,
  } = useChatStore()

  const { profile } = useRiskProfileStore()
  const archetypeId = profile?.archetypeId ?? null
  const archetype = archetypeId ? ARCHETYPES[archetypeId] : null

  const showNudgeBanner = !profile && ftuePromptDismissCount < 3

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping, ftuePromptShown])

  const handleSend = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return

    setInputValue('')

    addMessage({ role: 'user', content: trimmed })

    if (!hasSentFirstMessage) {
      markFirstMessageSent()
    }

    setTyping(true)

    setTimeout(() => {
      const { content, tags } = generateAIResponse(trimmed, archetypeId)
      addMessage({ role: 'assistant', content, attributionTags: tags })
      setTyping(false)

      // Show FTUE prompt after first AI response if no profile and not dismissed too many times
      if (!profile && !hasSentFirstMessage && ftuePromptDismissCount < 3) {
        markFtuePromptShown()
      }
    }, 900)
  }

  const handleFtueStart = () => {
    navigate('/risk-profile/questionnaire?entryPoint=chat-ftue&returnTo=/chat&mode=core')
  }

  const showFtueInline = ftuePromptShown && !profile && ftuePromptDismissCount < 3 && hasSentFirstMessage

  return (
    <div className="min-h-screen bg-slate-card flex flex-col">
      {/* Top bar */}
      <header className="bg-white border-b border-slate-border px-5 py-4 flex items-center gap-3 flex-shrink-0">
        <button type="button" onClick={() => navigate('/home')} className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-slate-card transition-colors" aria-label="Back">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M11 14L6 9l5-5" stroke="#0d1f3c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="flex-1">
          <p className="text-base font-semibold text-navy leading-tight">M1 Intelligence</p>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: profile ? '#00b09b' : '#9ca3af' }} />
            <p className="text-xs text-navy/50">{profile && archetype ? `Personalised · ${archetype.name}` : 'General info'}</p>
          </div>
        </div>
      </header>

      {/* Nudge banner */}
      {showNudgeBanner && (
        <ProfileNudgeBanner
          onDismiss={dismissFtuePrompt}
          onStart={handleFtueStart}
        />
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-4 flex flex-col gap-3">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full gap-3 px-6 text-center">
            <span className="text-4xl">💬</span>
            <p className="text-sm font-semibold text-navy">Ask M1 Intelligence anything</p>
            <p className="text-xs text-navy/50 leading-relaxed max-w-xs">
              {profile
                ? `Your ${archetype?.name} profile is active. Responses are personalised to your situation.`
                : 'General financial information is available to everyone. Complete your risk profile to unlock personalised advice.'}
            </p>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={msg.id}>
            <ChatMessage message={msg} />
            {/* Inject FTUE prompt after first AI message */}
            {showFtueInline && i === 1 && msg.role === 'assistant' && (
              <ChatFTUEPrompt onStart={handleFtueStart} onDismiss={dismissFtuePrompt} />
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start px-4">
            <div className="bg-white shadow-card px-4 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full bg-navy/30 animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Bottom bar */}
      <div className="bg-white border-t border-slate-border flex flex-col gap-0 flex-shrink-0">
        <SuggestedPromptBar onSelectPrompt={handleSend} archetypeId={archetypeId} />
        <div className="flex items-center gap-3 px-4 py-3">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(inputValue) } }}
            placeholder="Ask anything..."
            className="flex-1 bg-slate-card border border-slate-border rounded-2xl px-4 py-2.5 text-sm text-navy placeholder-navy/30 focus:outline-none focus:border-teal transition-colors"
          />
          <button
            type="button"
            onClick={() => handleSend(inputValue)}
            disabled={!inputValue.trim()}
            className="w-10 h-10 rounded-2xl flex items-center justify-center transition-colors focus:outline-none"
            style={{ backgroundColor: inputValue.trim() ? '#0d1f3c' : '#e2e8f0' }}
            aria-label="Send message"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M10 4l4 4-4 4" stroke={inputValue.trim() ? 'white' : '#9ca3af'} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
