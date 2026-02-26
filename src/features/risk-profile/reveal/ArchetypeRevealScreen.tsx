// src/features/risk-profile/reveal/ArchetypeRevealScreen.tsx

import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuestionnaireSessionStore } from '../../../store/questionnaireSessionStore'
import { useRiskProfileStore } from '../../../store/riskProfileStore'
import { ARCHETYPES } from '../../../constants/archetypes'
import { resolveArchetype, isNearBoundary } from '../utils/archetypeResolver'
import { calculateScores } from '../utils/scoreCalculator'
import { RevealLeftPanel } from './RevealLeftPanel'
import { RevealRightPanel } from './RevealRightPanel'
import { DEFAULT_ALLOCATION } from '../../../constants/allocations'
import { v4 as uuid } from '../../../utils/uuid'
import type { RiskProfile, RawAnswer } from '../../../types/riskProfile'

export function ArchetypeRevealScreen() {
  const navigate = useNavigate()
  const { session, clearSession } = useQuestionnaireSessionStore()
  const { saveProfile } = useRiskProfileStore()

  useEffect(() => {
    // #region agent log
    fetch('http://127.0.0.1:7457/ingest/599096ef-6920-473f-9cb6-796c4108047e',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'0c140c'},body:JSON.stringify({sessionId:'0c140c',location:'ArchetypeRevealScreen.tsx:useEffect',message:'Reveal guard effect ran',data:{hasSession:!!session,isComplete:session?.isComplete},timestamp:Date.now(),hypothesisId:'A'})}).catch(()=>{});
    // #endregion
    if (!session || !session.isComplete) {
      // #region agent log
      fetch('http://127.0.0.1:7457/ingest/599096ef-6920-473f-9cb6-796c4108047e',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'0c140c'},body:JSON.stringify({sessionId:'0c140c',location:'ArchetypeRevealScreen.tsx:useEffect',message:'Redirecting to questionnaire',data:{reason:!session?'noSession':'incomplete'},timestamp:Date.now(),hypothesisId:'A'})}).catch(()=>{});
      // #endregion
      navigate('/risk-profile/questionnaire')
    }
  }, [session, navigate])

  if (!session || !session.isComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-card">
        <div className="w-8 h-8 border-2 border-teal border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const archetypeId = resolveArchetype(session.runningScore)
  const archetype = ARCHETYPES[archetypeId]
  const allocation = session.currentAllocation ?? DEFAULT_ALLOCATION
  const scores = calculateScores(session.questions, session.answers)

  const rawAnswers: RawAnswer[] = session.questions
    .filter((q) => session.answers[q.id])
    .map((q) => ({
      questionId: q.id,
      answerId: session.answers[q.id].answerId,
      score: session.answers[q.id].score,
      dimension: q.dimension,
      answeredAt: new Date().toISOString(),
    }))

  const buildProfile = (): RiskProfile => {
    const now = new Date().toISOString()
    return {
      userId: 'demo_user',
      profileId: uuid(),
      profileVersion: 1,
      archetypeId,
      archetypeName: archetype.name,
      previousArchetypeId: null,
      scores,
      answers: rawAnswers,
      allocation,
      completionDepth: 'core',
      completionPercent: 40,
      coreCompletedAt: now,
      lastUpdatedAt: now,
      compliance: {
        coreFlowCompleted: true,
        personalizedAdviceUnlocked: true,
        consentGivenAt: now,
        entryPoint: session.entryPoint,
      },
      isNearBoundary: isNearBoundary(session.runningScore),
    }
  }

  const handleContinue = async () => {
    await saveProfile(buildProfile())
    const returnPath = session.returnContext?.path ?? '/home'
    clearSession()
    navigate(returnPath)
  }

  const handleGoHome = async () => {
    // #region agent log
    fetch('http://127.0.0.1:7457/ingest/599096ef-6920-473f-9cb6-796c4108047e',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'0c140c'},body:JSON.stringify({sessionId:'0c140c',location:'ArchetypeRevealScreen.tsx:handleGoHome',message:'handleGoHome entered',data:{},timestamp:Date.now(),hypothesisId:'B'})}).catch(()=>{});
    // #endregion
    await saveProfile(buildProfile())
    // #region agent log
    fetch('http://127.0.0.1:7457/ingest/599096ef-6920-473f-9cb6-796c4108047e',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'0c140c'},body:JSON.stringify({sessionId:'0c140c',location:'ArchetypeRevealScreen.tsx:handleGoHome',message:'saveProfile done, navigating /home',data:{},timestamp:Date.now(),runId:'post-fix'})}).catch(()=>{});
    // #endregion
    // Navigate first with state so HomeScreen clears session after we unmount;
    // clearing here would trigger the guard effect and redirect to questionnaire.
    navigate('/home', { state: { clearQuestionnaireSession: true } })
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row overflow-hidden">
      <div className="w-full md:w-[40%] md:min-h-screen">
        <RevealLeftPanel archetypeId={archetypeId} onContinue={handleContinue} onGoHome={handleGoHome} />
      </div>
      <div className="w-full md:w-[60%] md:min-h-screen bg-slate-card">
        <RevealRightPanel archetypeId={archetypeId} allocation={allocation} />
      </div>
    </div>
  )
}
