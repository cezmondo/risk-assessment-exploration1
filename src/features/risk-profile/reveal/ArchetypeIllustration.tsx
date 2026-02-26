// src/features/risk-profile/reveal/ArchetypeIllustration.tsx

import type { ArchetypeId } from '../../../types/riskProfile'

function ProtectorIllustration() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M60 12L20 28V58C20 82 38 102 60 108C82 102 100 82 100 58V28L60 12Z" fill="#1a3460" fillOpacity="0.15" stroke="#5b7fa6" strokeWidth="3" strokeLinejoin="round" />
      <path d="M60 20L28 34V58C28 78 42 95 60 100C78 95 92 78 92 58V34L60 20Z" fill="#5b7fa6" fillOpacity="0.25" />
      <path d="M44 60L55 71L76 50" stroke="#5b7fa6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function OptimizerIllustration() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="56" y="38" width="8" height="46" rx="4" fill="#7c5cbf" fillOpacity="0.4" />
      <rect x="44" y="78" width="32" height="6" rx="3" fill="#7c5cbf" />
      <rect x="22" y="46" width="76" height="5" rx="2.5" fill="#7c5cbf" fillOpacity="0.7" />
      <path d="M22 51C22 51 18 64 34 64C50 64 46 51 46 51" fill="#7c5cbf" fillOpacity="0.2" stroke="#7c5cbf" strokeWidth="2" strokeLinecap="round" />
      <path d="M74 51C74 51 70 64 86 64C102 64 98 51 98 51" fill="#7c5cbf" fillOpacity="0.2" stroke="#7c5cbf" strokeWidth="2" strokeLinecap="round" />
      <circle cx="60" cy="44" r="7" fill="#7c5cbf" />
    </svg>
  )
}

function SeekerIllustration() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="60" cy="95" rx="8" ry="14" fill="#f5a623" fillOpacity="0.4" />
      <ellipse cx="60" cy="97" rx="5" ry="9" fill="#f5a623" fillOpacity="0.6" />
      <path d="M60 18C60 18 42 34 42 58C42 68 50 75 60 75C70 75 78 68 78 58C78 34 60 18 60 18Z" fill="#00b09b" fillOpacity="0.2" stroke="#00b09b" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M60 22C60 22 50 36 50 56C50 64 54 70 60 70C66 70 70 64 70 56C70 36 60 22 60 22Z" fill="#00b09b" fillOpacity="0.4" />
      <path d="M42 60L34 72L50 68" fill="#00b09b" fillOpacity="0.5" stroke="#00b09b" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M78 60L86 72L70 68" fill="#00b09b" fillOpacity="0.5" stroke="#00b09b" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="60" cy="48" r="7" fill="white" stroke="#00b09b" strokeWidth="2" />
      <circle cx="60" cy="48" r="4" fill="#00b09b" fillOpacity="0.5" />
    </svg>
  )
}

function MaximizerIllustration() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="60" cy="60" r="42" fill="#f5a623" fillOpacity="0.1" stroke="#f5a623" strokeWidth="3" />
      <circle cx="60" cy="60" r="34" fill="#f5a623" fillOpacity="0.08" stroke="#f5a623" strokeWidth="1.5" strokeDasharray="4 4" />
      <text x="60" y="26" textAnchor="middle" fill="#f5a623" fontSize="10" fontWeight="700" fontFamily="DM Sans, sans-serif">N</text>
      <text x="60" y="101" textAnchor="middle" fill="#f5a623" fontSize="10" fontWeight="700" fontFamily="DM Sans, sans-serif">S</text>
      <text x="18" y="64" textAnchor="middle" fill="#f5a623" fontSize="10" fontWeight="700" fontFamily="DM Sans, sans-serif">W</text>
      <text x="102" y="64" textAnchor="middle" fill="#f5a623" fontSize="10" fontWeight="700" fontFamily="DM Sans, sans-serif">E</text>
      <path d="M60 60L82 38" stroke="#f5a623" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M60 60L42 78" stroke="#0d1f3c" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.4" />
      <circle cx="60" cy="60" r="5" fill="#f5a623" />
      <circle cx="60" cy="60" r="2.5" fill="white" />
    </svg>
  )
}

export function ArchetypeIllustration({ archetypeId }: { archetypeId: ArchetypeId }) {
  switch (archetypeId) {
    case 'steady_protector': return <ProtectorIllustration />
    case 'balanced_optimizer': return <OptimizerIllustration />
    case 'growth_seeker': return <SeekerIllustration />
    case 'strategic_maximizer': return <MaximizerIllustration />
  }
}
