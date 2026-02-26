import type { ArchetypeId } from '../types/riskProfile'

export const SUGGESTED_PROMPTS: Record<ArchetypeId | 'no_profile', string[]> = {
  no_profile: [
    'What is diversification?',
    'How do index funds work?',
    "What's the difference between stocks and bonds?",
    'How much should I invest each month?',
  ],
  steady_protector: [
    'How do I protect my portfolio in a downturn?',
    'What are the safest investment types?',
    'Should I hold more bonds right now?',
    'What is capital preservation investing?',
  ],
  balanced_optimizer: [
    'How do I rebalance my portfolio?',
    "What's a good mix of stocks and bonds for my situation?",
    'When should I shift toward more equities?',
    'How do I reduce volatility without sacrificing returns?',
  ],
  growth_seeker: [
    'Which sectors are best for long-term growth?',
    'How much volatility should I expect?',
    "What's a good international equity allocation?",
    'How do I think about dollar-cost averaging?',
  ],
  strategic_maximizer: [
    'How do I use alternatives to reduce correlation?',
    "What's the role of private equity for my situation?",
    'How should I think about leverage in my portfolio?',
    'What is factor investing and should I use it?',
  ],
}
