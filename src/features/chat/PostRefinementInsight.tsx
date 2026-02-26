// src/features/chat/PostRefinementInsight.tsx

import type { RiskProfile, ChatMessage } from '../../types/riskProfile'
import { ARCHETYPES } from '../../constants/archetypes'
import { v4 as uuid } from '../../utils/uuid'

const INSIGHTS: Record<string, string> = {
  steady_protector:
    "Now that I know more about your situation, I can be more specific. As someone who prioritises stability and has limited capacity for short-term losses, I'd focus on capital preservation — a bonds-heavy allocation with a small equity component for modest long-term growth. Protecting what you have is the right priority for your profile.",
  balanced_optimizer:
    "With a clearer picture of your goals and timeline, here's what makes sense for you: a balanced core of equities and bonds with periodic rebalancing. Your medium risk tolerance means you can capture reasonable growth without excessive volatility — the key is sticking to a disciplined rebalancing schedule.",
  growth_seeker:
    "Now that I understand your longer horizon and stronger growth need, I'd lean into a growth-oriented equity allocation — particularly global diversification across developed and emerging markets. Your timeline gives you room to absorb volatility, which is exactly when compounding works most powerfully.",
  strategic_maximizer:
    "With your strong balance sheet and high risk capacity, you have more tools available than most investors. Beyond a high-equity core, it makes sense to explore alternatives for decorrelation — private credit, infrastructure, or commodities. These can reduce portfolio volatility without sacrificing expected returns at your risk level.",
}

export function generateInsightMessage(profile: RiskProfile): ChatMessage {
  const insight = INSIGHTS[profile.archetypeId] ?? INSIGHTS['balanced_optimizer']
  const archetype = ARCHETYPES[profile.archetypeId]

  return {
    id: uuid(),
    role: 'assistant',
    content: insight,
    timestamp: new Date().toISOString(),
    isPostRefinementInsight: true,
    attributionTags: [
      {
        tagId: uuid(),
        label: `Personalised for your ${archetype.name} profile`,
        dimension: 'archetype',
        messageId: '',
      },
    ],
  }
}
