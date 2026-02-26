// src/features/chat/ChatMessage.tsx

import { AttributionTagRow } from './AttributionTagRow'
import type { ChatMessage as ChatMessageType } from '../../types/riskProfile'

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export function ChatMessage({ message }: { message: ChatMessageType }) {
  const isUser = message.role === 'user'

  if (isUser) {
    return (
      <div className="flex justify-end px-4">
        <div className="max-w-[75%]">
          <div className="bg-navy text-white px-4 py-3 rounded-2xl rounded-br-sm text-sm leading-relaxed">
            {message.content}
          </div>
          <p className="text-xs text-navy/30 mt-1 text-right">{formatTime(message.timestamp)}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex justify-start px-4">
      <div className="max-w-[80%]">
        <div className="relative">
          {message.isPostRefinementInsight && (
            <span
              className="absolute -top-2 right-3 px-2 py-0.5 rounded-full text-xs font-semibold text-white"
              style={{ backgroundColor: '#00b09b', fontSize: '10px' }}
            >
              New insight
            </span>
          )}
          <div
            className="bg-white shadow-card px-4 py-3 rounded-2xl rounded-bl-sm text-sm text-navy leading-relaxed"
            style={message.isPostRefinementInsight ? { borderTop: '2px solid #00b09b' } : {}}
          >
            {message.content}
          </div>
        </div>
        {message.attributionTags && message.attributionTags.length > 0 && (
          <AttributionTagRow tags={message.attributionTags} />
        )}
        <p className="text-xs text-navy/30 mt-1">{formatTime(message.timestamp)}</p>
      </div>
    </div>
  )
}
