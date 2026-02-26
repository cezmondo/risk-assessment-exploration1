import type { Archetype, ArchetypeId } from '../types/riskProfile'

export const ARCHETYPES: Record<ArchetypeId, Archetype> = {
  steady_protector: {
    id: 'steady_protector',
    name: 'Steady Protector',
    emoji: '🛡️',
    tagline: 'You value security above all else',
    toleranceLabel: 'Low Tolerance',
    capacityLabel: 'Low Capacity',
    color: '#5b7fa6',
    gradient: 'linear-gradient(135deg, #1a3460 0%, #5b7fa6 100%)',
    scoreRange: [6, 10],
  },
  balanced_optimizer: {
    id: 'balanced_optimizer',
    name: 'Balanced Optimizer',
    emoji: '⚖️',
    tagline: 'You balance caution with ambition',
    toleranceLabel: 'Medium Tolerance',
    capacityLabel: 'Medium Capacity',
    color: '#7c5cbf',
    gradient: 'linear-gradient(135deg, #2d1b6b 0%, #7c5cbf 100%)',
    scoreRange: [11, 15],
  },
  growth_seeker: {
    id: 'growth_seeker',
    name: 'Growth Seeker',
    emoji: '🚀',
    tagline: 'You embrace risk for long-term reward',
    toleranceLabel: 'High Tolerance',
    capacityLabel: 'Long Horizon',
    color: '#00b09b',
    gradient: 'linear-gradient(135deg, #0d3d38 0%, #00b09b 100%)',
    scoreRange: [16, 20],
  },
  strategic_maximizer: {
    id: 'strategic_maximizer',
    name: 'Strategic Maximizer',
    emoji: '🧭',
    tagline: 'You pursue maximum growth with conviction',
    toleranceLabel: 'High Tolerance',
    capacityLabel: 'Strong Balance Sheet',
    color: '#f5a623',
    gradient: 'linear-gradient(135deg, #5c3a00 0%, #f5a623 100%)',
    scoreRange: [21, 24],
  },
}

export const ARCHETYPE_ORDER: ArchetypeId[] = [
  'steady_protector',
  'balanced_optimizer',
  'growth_seeker',
  'strategic_maximizer',
]

export const getArchetype = (id: ArchetypeId): Archetype => ARCHETYPES[id]
