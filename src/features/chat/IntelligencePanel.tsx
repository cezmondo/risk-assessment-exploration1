// src/features/chat/IntelligencePanel.tsx

import { useRef, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useChatStore } from '../../store/chatStore'
import { useRiskProfileStore } from '../../store/riskProfileStore'
import { ARCHETYPES } from '../../constants/archetypes'
import { ChatMessage } from './ChatMessage'
import { ChatFTUEPrompt } from './ChatFTUEPrompt'
import { SuggestedPromptBar } from './SuggestedPromptBar'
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
    steady_protector: `As a ${archetype.name}, your priority is capital preservation. For your question, I'd lean toward approaches that minimise volatility — high-quality bonds and dividend-paying equities with strong balance sheets.`,
    balanced_optimizer: `Given your ${archetype.name} profile, you're well-positioned to balance growth and stability. A core allocation of 55% equities and 35% bonds, with 10% in alternatives, works well. Rebalancing quarterly maintains this discipline.`,
    growth_seeker: `Your ${archetype.name} profile means you can tolerate meaningful volatility in exchange for stronger long-term returns. Focus on a globally diversified equity portfolio — US large caps, international developed markets, and a small emerging markets tilt.`,
    strategic_maximizer: `With your ${archetype.name} profile and strong financial foundation, consider a high-equity core supplemented by alternatives — private credit or infrastructure adds income and decorrelation without sacrificing expected returns.`,
  }
  const content = responses[archetypeId] ?? responses['balanced_optimizer']
  const tags: AttributionTag[] = [
    { tagId: uuid(), label: `Personalised for your ${archetype?.name} profile`, dimension: 'archetype', messageId: msgId },
    { tagId: uuid(), label: 'Based on your risk tolerance', dimension: 'behavioral_tolerance', messageId: msgId },
  ]
  return { content, tags }
}

interface IntelligencePanelProps {
  onClose: () => void
}

export function IntelligencePanel({ onClose }: IntelligencePanelProps) {
  const navigate = useNavigate()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const [inputValue, setInputValue] = useState('')

  const {
    messages, hasSentFirstMessage, ftuePromptDismissCount, ftuePromptShown,
    isTyping, addMessage, setTyping, markFirstMessageSent, markFtuePromptShown, dismissFtuePrompt,
  } = useChatStore()

  const { profile } = useRiskProfileStore()
  const archetypeId = profile?.archetypeId ?? null
  const archetype = archetypeId ? ARCHETYPES[archetypeId] : null

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const handleSend = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    setInputValue('')
    addMessage({ role: 'user', content: trimmed })
    if (!hasSentFirstMessage) markFirstMessageSent()
    setTyping(true)
    setTimeout(() => {
      const { content, tags } = generateAIResponse(trimmed, archetypeId)
      addMessage({ role: 'assistant', content, attributionTags: tags })
      setTyping(false)
      if (!profile && !hasSentFirstMessage && ftuePromptDismissCount < 3) markFtuePromptShown()
    }, 900)
  }

  const handleFtueStart = () => {
    navigate('/risk-profile/questionnaire?entryPoint=chat-ftue&returnTo=/home&mode=core')
  }

  const showFtueInline = ftuePromptShown && !profile && ftuePromptDismissCount < 3 && hasSentFirstMessage

  return (
    <div className="flex flex-col h-full bg-white border-r border-slate-border" style={{ width: 360 }}>

      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-slate-border flex-shrink-0">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-navy leading-tight">M1 Intelligence</p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: profile ? '#00b09b' : '#9ca3af' }} />
            <p className="text-xs text-navy/50 truncate">
              {profile && archetype ? `Personalised · ${archetype.name}` : 'General info'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-slate-card transition-colors flex-shrink-0"
          aria-label="Close Intelligence"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 2l10 10M12 2L2 12" stroke="#0d1f3c" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-3 flex flex-col gap-2">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full gap-3 px-5 text-center">
            <span className="text-3xl">💬</span>
            <p className="text-sm font-semibold text-navy">Ask M1 Intelligence anything</p>
            <p className="text-xs text-navy/50 leading-relaxed">
              {profile
                ? `Your ${archetype?.name} profile is active. Responses are personalised to your situation.`
                : 'Complete your risk profile to unlock personalised advice.'}
            </p>
            <div className="w-full mt-1">
              <SuggestedPromptBar onSelectPrompt={handleSend} archetypeId={archetypeId} />
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={msg.id}>
            <ChatMessage message={msg} />
            {showFtueInline && i === 1 && msg.role === 'assistant' && (
              <ChatFTUEPrompt onStart={handleFtueStart} onDismiss={dismissFtuePrompt} />
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start px-4">
            <div className="bg-slate-card px-4 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1">
              {[0, 1, 2].map((i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-navy/30 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-slate-border flex-shrink-0">
        <div className="flex items-center gap-2 px-3 py-3">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(inputValue) } }}
            placeholder="Ask anything..."
            className="flex-1 bg-slate-card border border-slate-border rounded-xl px-3 py-2 text-sm text-navy placeholder-navy/30 focus:outline-none focus:border-teal transition-colors"
          />
          <button
            type="button"
            onClick={() => handleSend(inputValue)}
            disabled={!inputValue.trim()}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors focus:outline-none flex-shrink-0"
            style={{ backgroundColor: inputValue.trim() ? '#0d1f3c' : '#e2e8f0' }}
            aria-label="Send"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M8 3l4 4-4 4" stroke={inputValue.trim() ? 'white' : '#9ca3af'} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
