# M1 Finance Risk Profiling — Implementation Plan

---

## Table of Contents

1. [Component Architecture](#1-component-architecture)
2. [State Management Plan](#2-state-management-plan)
3. [API / Data Schema](#3-api--data-schema)
4. [Routing Plan](#4-routing-plan)
5. [Question Design](#5-question-design)
6. [Scoring Logic](#6-scoring-logic)
7. [Progressive Disclosure Plan](#7-progressive-disclosure-plan)
8. [M1 Intelligence Integration Points](#8-m1-intelligence-integration-points)
9. [Settings Page Layout](#9-settings-page-layout)
10. [Edge Cases](#10-edge-cases)
11. [Assumptions & Open Questions](#11-assumptions--open-questions)
12. [Projected Net Worth — Implementation Plan](#12-projected-net-worth--implementation-plan)

---

## 1. Component Architecture

Components are grouped by domain. All paths are relative to `src/`.

---

### 1.1 Entry Point Components

| Component | Location | Responsibility |
|---|---|---|
| `AddAccountFlowContainer` | `features/add-account/` | Orchestrates the add-account journey; checks for risk profile before progressing to account setup |
| `AccountTypeSelector` | `features/add-account/` | Renders account type cards; on selection triggers profile gate check |
| `RiskProfileGate` | `features/risk-profile/` | Shared gate logic; reads profile state, routes to questionnaire if incomplete, passes through if complete |
| `ChatFTUEDetector` | `features/chat/` | Detects first message in M1 Intelligence session; injects the FTUE prompt after AI's initial response |
| `ChatFTUEPrompt` | `features/chat/` | Inline card rendered within the chat thread; "Before we continue, let's get to know your risk profile" with CTA |

---

### 1.2 Questionnaire Shell

| Component | Location | Responsibility |
|---|---|---|
| `RiskQuestionnaire` | `features/risk-profile/questionnaire/` | Top-level orchestrator; owns question progression, running score, session state; renders `QuestionLayout` |
| `QuestionLayout` | `features/risk-profile/questionnaire/` | Two-column layout wrapper: left (question panel), right (pie chart + archetype strip). Responsive collapse to single column on mobile |
| `ProgressIndicator` | `features/risk-profile/questionnaire/` | Step dots or segmented bar; shows current question out of total; animated fill on advance |
| `QuestionPanel` | `features/risk-profile/questionnaire/` | Left panel container; renders `QuestionCard` and handles answer selection callbacks |
| `QuestionCard` | `features/risk-profile/questionnaire/` | "Picture this..." scenario text, question body, renders 4 × `AnswerOption` |
| `AnswerOption` | `features/risk-profile/questionnaire/` | Selectable card; idle / hover / selected states; triggers score update on click; score value is internal, not displayed |
| `QuestionNavigation` | `features/risk-profile/questionnaire/` | Back / Next controls; Next disabled until an answer is selected; Back re-enables previous answer |

---

### 1.3 Right-Panel Visualisation Components

| Component | Location | Responsibility |
|---|---|---|
| `RightPanel` | `features/risk-profile/questionnaire/` | Container for pie chart + archetype strip; stacked vertically |
| `AnimatedPieChart` | `features/risk-profile/questionnaire/pie/` | SVG-based pie; four slices (equities, bonds, alternatives, cash); animates slice angles smoothly on each answer; no percentage labels during flow |
| `PieSlice` | `features/risk-profile/questionnaire/pie/` | Single SVG arc path; accepts target angle, animates via Framer Motion or CSS transitions; coloured per brand palette |
| `PieLegend` | `features/risk-profile/questionnaire/pie/` | Shown only on reveal screen; lists slice label + percentage |
| `ArchetypePreviewStrip` | `features/risk-profile/questionnaire/` | Vertical list of all four archetypes; default greyed-out; trending archetype animates into focus |
| `ArchetypePreviewItem` | `features/risk-profile/questionnaire/` | Single row: emoji + name; accepts `status: 'trending' | 'inactive'`; trending state: emoji grows, name colourises, subtle tinted background, micro-label "Trending toward this" |
| `StripDisclaimer` | `features/risk-profile/questionnaire/` | Small text below strip: "Your profile is revealed at the end" |

---

### 1.4 Archetype Reveal (Reward Screen)

| Component | Location | Responsibility |
|---|---|---|
| `ArchetypeRevealScreen` | `features/risk-profile/reveal/` | Full-screen two-panel layout; left reward panel, right allocation panel |
| `RevealLeftPanel` | `features/risk-profile/reveal/` | Gradient background tinted per archetype; contains badge, name, tagline, tags, CTAs |
| `ArchetypeBadge` | `features/risk-profile/reveal/` | Circular container with glow shadow; houses `ArchetypeIllustration`; animates in with scale-up pop |
| `ArchetypeIllustration` | `features/risk-profile/reveal/` | Renders the correct SVG per archetype ID (shield, scale, rocket, compass); accepts `archetypeId` prop |
| `ArchetypeTag` | `shared/components/` | Reusable pill tag; used for tolerance ("Low Tolerance") and capacity ("High Capacity") labels; colour driven by archetype brand colour |
| `RevealRightPanel` | `features/risk-profile/reveal/` | Contains final pie with labels revealed, slice breakdown list, archetype reference list |
| `AllocationBreakdown` | `features/risk-profile/reveal/` | Final pie chart + `PieLegend` + illustrative disclaimer text |
| `ArchetypeReferenceList` | `features/risk-profile/reveal/` | All four archetypes; user's highlighted with "You" badge, others at lower opacity; each shows emoji, name, tagline |
| `RevealCTAGroup` | `features/risk-profile/reveal/` | "Open my account →" primary button + "Update your profile anytime in Financial Profile settings" secondary note |

---

### 1.5 Settings Page Components

| Component | Location | Responsibility |
|---|---|---|
| `FinancialProfilePage` | `features/settings/financial-profile/` | Full settings page; orchestrates all sub-components; reads profile from store |
| `ProfileCard` | `features/settings/financial-profile/` | Summary card: archetype emoji/name/tagline, tolerance/capacity tags, completeness meter, advice status, last updated |
| `CompletenessMeter` | `features/settings/financial-profile/` | Animated horizontal progress bar; label shows "40%", "70%", "100%"; animates on completion events |
| `AdviceStatusIndicator` | `features/settings/financial-profile/` | Pill indicator: "Advice active" (green dot) or "General info only" (grey dot) |
| `ProfileActionButtons` | `features/settings/financial-profile/` | Two primary CTAs: "Refine my profile" and "Update my profile"; open respective bottom sheets |
| `AllocationSummaryCard` | `features/settings/financial-profile/` | Mini pie + slice list showing current allocation on settings page |
| `FullRetakeSection` | `features/settings/financial-profile/` | Visually de-emphasised section lower on page; "If your life situation has fundamentally changed" copy + "Retake full assessment" link |
| `PostRefinementAdvicePreview` | `features/settings/financial-profile/` | Surfaced after refinement completes; shows the before/after advice snippet inline on settings page |

---

### 1.6 Bottom Sheet Flows

| Component | Location | Responsibility |
|---|---|---|
| `BottomSheet` | `shared/components/bottom-sheet/` | Reusable sheet container; handles open/close animation, backdrop, drag-to-dismiss |
| `RefineProfileSheet` | `features/settings/financial-profile/sheets/` | 3-question refinement flow within `BottomSheet`; on completion triggers before/after advice comparison |
| `UpdateProfileSheet` | `features/settings/financial-profile/sheets/` | 3–4 key questions; on completion triggers archetype change check and reveal |
| `ArchetypeChangeReveal` | `features/settings/financial-profile/sheets/` | "You've moved from [old] to [new]" reveal within the sheet; before/after archetype cards |
| `SameArchetypeConfirmation` | `features/settings/financial-profile/sheets/` | "Still a [Archetype]" screen shown when update produces no archetype change |
| `BeforeAfterAdviceComparison` | `features/settings/financial-profile/sheets/` | Side-by-side or stacked comparison: same sample question, generic response vs. personalised response |

---

### 1.7 M1 Intelligence Chat Components

| Component | Location | Responsibility |
|---|---|---|
| `ChatContainer` | `features/chat/` | Existing chat shell; extended to read profile state and pass to AI context |
| `ChatMessage` | `features/chat/` | Individual message bubble; extended to optionally render `AttributionTagRow` beneath AI messages |
| `AttributionTagRow` | `features/chat/` | Horizontal strip of `AttributionTag` pills beneath a personalised AI response |
| `AttributionTag` | `features/chat/` | Single pill: "Based on your time horizon", "Based on your income stability data"; teal/brand colour; informational only |
| `SuggestedPromptBar` | `features/chat/` | Horizontal scroll of suggested prompts; adapts content based on profile existence and archetype |
| `PostRefinementInsight` | `features/chat/` | One-time AI message surfaced immediately after refinement completion; references new profile data directly |
| `ProfileNudgeBanner` | `features/chat/` | Persistent (but dismissable) banner for users without a profile; not shown again after 3 dismissals |

---

### 1.8 Shared / Utility

| Component / Module | Location | Responsibility |
|---|---|---|
| `scoreCalculator` | `features/risk-profile/utils/` | Pure function: takes array of `{questionId, score}`, returns dimension scores and total |
| `archetypeResolver` | `features/risk-profile/utils/` | Maps total score to `ArchetypeId`; handles boundary assignment |
| `allocationInterpolator` | `features/risk-profile/utils/` | Maps running score to pie allocations; interpolates between band breakpoints |
| `profileCompletionChecker` | `features/risk-profile/utils/` | Returns completion depth and percentage from profile object |
| `trendingArchetypeProjector` | `features/risk-profile/utils/` | Given answers so far + remaining questions, projects likely final archetype |

---

## 2. State Management Plan

**Recommended store:** Zustand (lightweight, minimal boilerplate) or Redux Toolkit if the existing prototype already uses Redux. The plan is store-agnostic — slices/stores map 1:1 regardless.

---

### 2.1 Store Slices

#### `riskProfileStore`
Persisted to backend on completion. Read across the entire application.

```
{
  profile: RiskProfile | null,        // See schema in section 3
  profileStatus: 'none' | 'loading' | 'loaded' | 'error',
  isFetchingProfile: boolean,
  lastSyncedAt: string | null
}
```

Actions: `fetchProfile`, `saveProfile`, `updateProfile`, `clearProfile`

---

#### `questionnaireSessionStore`
Ephemeral — lives only for the duration of an active questionnaire session. Cleared on completion or abandonment.

```
{
  sessionId: string,                  // UUID generated on session start
  entryPoint: 'add-account' | 'chat-ftue' | 'settings-retake',
  returnContext: ReturnContext,        // Where to send user after completion
  mode: 'core' | 'refine' | 'update' | 'retake',
  questions: Question[],              // Ordered list for this session
  currentQuestionIndex: number,
  answers: {
    [questionId: string]: {
      answerId: string,
      score: number                   // 1–4
    }
  },
  runningScore: number,               // Recalculated after each answer
  runningDimensionScores: {
    behavioralTolerance: number,
    abilityToTakeRisk: number,
    needToTakeRisk: number
  },
  trendingArchetypeId: ArchetypeId | null,
  currentAllocation: PieAllocation,  // Live pie state
  isComplete: boolean,
  abandonedAt: string | null          // Timestamp if user left mid-flow
}
```

Actions: `startSession`, `recordAnswer`, `goBack`, `completeSession`, `abandonSession`, `resumeSession`

Persistence strategy: `sessionStorage` (survives accidental page refresh within tab, cleared on tab close). Do NOT persist to localStorage — incomplete profiles should not outlive the session.

---

#### `chatStore`
Extended from existing chat state.

```
{
  // ...existing chat state...
  hasSentFirstMessage: boolean,
  ftuePromptDismissCount: number,     // Track dismissals to reduce nudge frequency
  ftuePromptShown: boolean,           // Whether prompt has been injected this session
  postRefinementInsightShown: boolean // Prevent duplicate surfacing
}
```

---

#### `uiStore`
Transient UI state.

```
{
  activeBottomSheet: 'refine' | 'update' | 'retake' | null,
  revealScreenVisible: boolean
}
```

---

### 2.2 Data Flow Diagram

```
Entry Point (Add Account / Chat FTUE)
        │
        ▼
RiskProfileGate ──reads──► riskProfileStore.profile
        │
  profile exists? ──yes──► pass through to destination
        │
       no
        │
        ▼
questionnaireSessionStore.startSession({ entryPoint, returnContext })
        │
        ▼
RiskQuestionnaire ──reads──► sessionStore.questions, currentQuestionIndex
        │
  user selects answer
        │
        ▼
sessionStore.recordAnswer(questionId, answerId, score)
  ├─► recalculate runningScore
  ├─► recalculate trendingArchetypeId
  └─► recalculate currentAllocation
        │
        ▼
AnimatedPieChart ──reads──► sessionStore.currentAllocation
ArchetypePreviewStrip ──reads──► sessionStore.trendingArchetypeId
        │
  all questions answered
        │
        ▼
sessionStore.completeSession()
  └─► compute final archetype, allocation, dimension scores
        │
        ▼
ArchetypeRevealScreen ──reads──► sessionStore (final state)
        │
  user taps primary CTA
        │
        ▼
riskProfileStore.saveProfile(derivedProfile) ──POST──► /api/risk-profile
        │
        ▼
navigate to returnContext destination
sessionStore cleared
```

---

## 3. API / Data Schema

### 3.1 Risk Profile Object (canonical)

This is the shape stored in the backend and consumed by M1 Intelligence.

```
RiskProfile {
  // Identity
  userId:               string          // M1 user ID
  profileId:            string          // UUID, stable across updates
  profileVersion:       number          // Increments on every save (1, 2, 3…)

  // Archetype
  archetypeId:          'steady_protector'
                      | 'balanced_optimizer'
                      | 'growth_seeker'
                      | 'strategic_maximizer'
  archetypeName:        string          // Human-readable, derived
  previousArchetypeId:  ArchetypeId | null  // Set on update; null on first save

  // Scores
  scores: {
    behavioralTolerance:  number        // Sum of Q1 + Q2, range 2–8
    abilityToTakeRisk:    number        // Sum of Q3 + Q4, range 2–8
    needToTakeRisk:       number        // Sum of Q5 + Q6, range 2–8
    total:                number        // Sum of all, range 6–24
  }

  // Raw answers (full audit trail, required for compliance)
  answers: Array<{
    questionId:   string
    answerId:     string
    score:        number                // 1–4
    dimension:    'behavioral_tolerance'
                | 'ability_to_take_risk'
                | 'need_to_take_risk'
    answeredAt:   string                // ISO 8601
  }>

  // Allocation (illustrative; production values set by investment team)
  allocation: {
    equities:      number               // Percentage, e.g. 60
    bonds:         number
    alternatives:  number
    cash:          number
  }

  // Completion
  completionDepth:   'core' | 'refined' | 'full'
  completionPercent: 40 | 70 | 100
  coreCompletedAt:   string            // ISO 8601; set once, never overwritten
  refinedCompletedAt?:  string
  fullCompletedAt?:     string
  lastUpdatedAt:     string

  // Compliance
  compliance: {
    coreFlowCompleted:             boolean
    personalizedAdviceUnlocked:    boolean
    consentGivenAt:                string    // Timestamp of explicit consent if required
    entryPoint:                    'add-account' | 'chat-ftue' | 'settings-retake'
  }
}
```

---

### 3.2 API Endpoints

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/v1/risk-profile` | Fetch current user's profile; returns `RiskProfile | null` |
| `POST` | `/api/v1/risk-profile` | Create profile on first completion |
| `PUT` | `/api/v1/risk-profile` | Update profile (refine/update/retake); increments `profileVersion`, sets `previousArchetypeId` |
| `GET` | `/api/v1/risk-profile/history` | List previous profile versions (compliance audit) |

---

### 3.3 M1 Intelligence Context Payload

When the AI receives a chat request for a user with a profile, this object is injected into the system context:

```
IntelligenceProfileContext {
  hasProfile:          boolean
  archetypeId:         ArchetypeId | null
  completionDepth:     'none' | 'core' | 'refined' | 'full'
  scores: {
    behavioralTolerance:  number | null
    abilityToTakeRisk:    number | null
    needToTakeRisk:       number | null
    total:                number | null
  }
  allocation:          PieAllocation | null

  // Derived signals for AI (human-readable)
  signals: {
    riskTolerance:       'low' | 'medium' | 'high'
    investmentHorizon:   'short' | 'medium' | 'long'    // Derived from ability score
    growthNeed:          'low' | 'medium' | 'high'       // Derived from need score
  }
}
```

The AI uses `signals` for natural language personalisation. The `scores` object enables attribution tag generation. The AI identifies which dimension is most relevant to its answer and tags accordingly.

---

### 3.4 Attribution Tag Schema

```
AttributionTag {
  tagId:       string
  label:       string          // "Based on your time horizon"
  dimension:   'behavioral_tolerance'
             | 'ability_to_take_risk'
             | 'need_to_take_risk'
             | 'archetype'
  messageId:   string          // The AI message this tag belongs to
}
```

Tags are returned by the AI response payload, not generated client-side.

---

## 4. Routing Plan

### 4.1 Route Table

| Route | Component | Notes |
|---|---|---|
| `/home` | `HomeScreen` | Existing; "Add account" entry point here |
| `/add-account` | `AddAccountFlowContainer` | Existing or new; orchestrates add-account steps |
| `/add-account/account-type` | `AccountTypeSelector` | Step 1 of add-account |
| `/risk-profile/questionnaire` | `RiskQuestionnaire` | Core questionnaire; query params below |
| `/risk-profile/reveal` | `ArchetypeRevealScreen` | Post-questionnaire reveal; protected — redirects to questionnaire if no completed session |
| `/chat` | `ChatContainer` | Existing M1 Intelligence chat |
| `/settings/financial-profile` | `FinancialProfilePage` | Settings page |

Query parameters for `/risk-profile/questionnaire`:
- `?entryPoint=add-account&returnTo=/add-account/confirm&accountType=brokerage`
- `?entryPoint=chat-ftue&returnTo=/chat`
- `?entryPoint=settings-retake&returnTo=/settings/financial-profile`
- `?mode=core|refine|update|retake` (default: `core`)

Bottom sheet flows (refine/update) do NOT change the URL. They render as overlays on `/settings/financial-profile`. If deep linking to a specific sheet is needed in future, hash routes (`#refine`, `#update`) can be added.

---

### 4.2 Entry Point Flow: Add Account

```
/home
  └─► user taps "Add Account"
      └─► /add-account/account-type
          └─► user selects account type
              └─► RiskProfileGate checks riskProfileStore.profile
                  ├─► profile exists → /add-account/confirm (skip questionnaire)
                  └─► no profile → /risk-profile/questionnaire
                                   ?entryPoint=add-account
                                   &returnTo=/add-account/confirm
                                   &accountType={selectedType}
                      └─► user completes questionnaire
                          └─► /risk-profile/reveal
                              └─► user taps "Open my account →"
                                  └─► /add-account/confirm (resume original flow)
```

---

### 4.3 Entry Point Flow: M1 Intelligence Chat FTUE

```
/chat
  └─► user sends first message
      └─► ChatFTUEDetector fires
          └─► AI responds briefly to the message content
              └─► ChatFTUEPrompt renders inline in thread
                  ├─► user dismisses → increment ftuePromptDismissCount; continue chat
                  └─► user accepts → /risk-profile/questionnaire
                                     ?entryPoint=chat-ftue
                                     &returnTo=/chat
                      └─► user completes questionnaire
                          └─► /risk-profile/reveal
                              └─► user taps "Open my account →" or "Done"
                                  └─► /chat (PostRefinementInsight appears)
```

Note: For the demo/prototype, the FTUE triggers on any first message regardless of content. For production, a content classifier would determine if advice-intent is present.

---

### 4.4 Return Context Preservation

`returnContext` is stored in `questionnaireSessionStore` at session start, not in the URL (prevents users from bookmarking and re-triggering). On `completeSession()`, the router reads `returnContext.path` and navigates there.

If the user navigates away mid-flow (browser back, direct URL entry), the session is preserved in `sessionStorage`. On return to `/risk-profile/questionnaire`, the session is detected and a "Continue where you left off" prompt is shown.

---

## 5. Question Design

Six core questions. Two per risk dimension. Scenario-framed, conversational tone, no financial jargon or scoring labels visible to users.

Answer options are ordered conservatively to aggressively (score 1 → 4). Option labels are randomised display-wise if desired to reduce order bias, but score mapping is fixed internally.

---

### Dimension 1: Behavioral Loss Tolerance (Q1 + Q2)

**Q1 — The Market Drop**
> Picture this: You check your M1 portfolio one morning and it's down 22% — roughly $11,000 on a $50,000 account. Markets have been volatile for three weeks with no clear end in sight. What do you do?

| Option | Text | Score |
|---|---|---|
| A | Sell now and move to cash. I'd rather lock in the loss than risk it getting worse. | 1 |
| B | Shift some of my portfolio into bonds or cash to reduce my exposure. | 2 |
| C | Hold. Downturns are part of investing. I'll stay the course and wait it out. | 3 |
| D | Buy more. This is exactly the kind of dip I've been waiting to buy into. | 4 |

---

**Q2 — The Dinner Party**
> You're at a dinner party and a friend mentions they just moved all their investments to cash because they're worried about a recession. Three other people at the table nod in agreement. How does this land for you?

| Option | Text | Score |
|---|---|---|
| A | It makes me uneasy. If smart people are worried, maybe I should be too. | 1 |
| B | I take note and plan to review my allocation this week. | 2 |
| C | I get it, but I tune it out. I stick to my plan regardless of what others are doing. | 3 |
| D | I'm not worried — if anything, I'm thinking about how to position for the recovery. | 4 |

---

### Dimension 2: Ability to Take Risk (Q3 + Q4)

**Q3 — The Long Freeze**
> Imagine your portfolio dropped 30% and stayed there for three full years. Based on your current life situation, would you be able to leave it untouched and wait for recovery?

| Option | Text | Score |
|---|---|---|
| A | No — I'd likely need to start withdrawing within 6 months. | 1 |
| B | Probably within 1–2 years if things didn't turn around, yes. | 2 |
| C | I think so — I have enough income or savings to avoid touching it for a few years. | 3 |
| D | Absolutely. This money isn't earmarked for anything in the next decade. | 4 |

---

**Q4 — The Expensive Month**
> Picture this: In a single month, your car needs a major repair, an unexpected medical bill arrives, and your landlord raises your rent. Could your finances absorb this without you touching your investment portfolio?

| Option | Text | Score |
|---|---|---|
| A | No — I'd have to sell investments to cover it. | 1 |
| B | It would be very tight, but I could probably manage with savings if I cut back. | 2 |
| C | Yes — I have an emergency fund specifically so I don't have to touch my portfolio. | 3 |
| D | Easily. I keep significant liquid reserves completely separate from my investments. | 4 |

---

### Dimension 3: Need to Take Risk (Q5 + Q6)

**Q5 — The Gap**
> Think about your biggest financial goal — buying a home, retiring comfortably, building generational wealth. If your investments grew at a cautious 3–4% per year, you'd likely fall significantly short of that goal. What's your instinct?

| Option | Text | Score |
|---|---|---|
| A | I'd scale back the goal before taking on more investment risk. | 1 |
| B | I'd accept a little more risk to close part of the gap, but not aggressively. | 2 |
| C | I need real growth to hit my goals — I'm willing to accept higher volatility for it. | 3 |
| D | My goals require strong returns. I'm fully committed to a high-growth strategy. | 4 |

---

**Q6 — The Finish Line**
> Fast forward to the day you hit your savings target. What matters most to you at that point?

| Option | Text | Score |
|---|---|---|
| A | Protecting what I've built. I can't afford to lose it at this stage. | 1 |
| B | A mix — some continued growth, but mostly keeping what I have. | 2 |
| C | Keep growing. I want my money working hard even after I hit my target. | 3 |
| D | Maximum growth. I have other income sources and don't plan to draw down my portfolio heavily. | 4 |

---

## 6. Scoring Logic

### 6.1 Dimension Score Calculation

```
behavioralTolerance  = score(Q1) + score(Q2)    // range: 2–8
abilityToTakeRisk    = score(Q3) + score(Q4)    // range: 2–8
needToTakeRisk       = score(Q5) + score(Q6)    // range: 2–8
totalScore           = sum of all six            // range: 6–24
```

---

### 6.2 Archetype Assignment

| Total Score | Archetype |
|---|---|
| 6 – 10 | Steady Protector 🛡️ |
| 11 – 15 | Balanced Optimizer ⚖️ |
| 16 – 20 | Growth Seeker 🚀 |
| 21 – 24 | Strategic Maximizer 🧭 |

Boundary rule: Score sits exactly at a boundary (10, 15, 20)? Assign the lower archetype. This is the conservative default and is reviewable with the product team.

---

### 6.3 Allocation Interpolation (Per Score Band)

| Score | Equities | Bonds | Alternatives | Cash |
|---|---|---|---|---|
| 6 | 25% | 55% | 15% | 5% |
| 10 | 35% | 45% | 15% | 5% |
| 11 | 45% | 35% | 15% | 5% |
| 15 | 55% | 30% | 10% | 5% |
| 16 | 65% | 20% | 10% | 5% |
| 20 | 75% | 15% | 8% | 2% |
| 21 | 80% | 10% | 8% | 2% |
| 24 | 85% | 5% | 8% | 2% |

**Note:** Values above are illustrative placeholders for prototype/demo only. Production allocation bands must be defined and signed off by the investment team before launch.

The `allocationInterpolator` utility performs linear interpolation between the two nearest score breakpoints to produce a smooth pie animation during the questionnaire.

---

### 6.4 Trending Archetype Projection (Mid-Questionnaire)

The `trendingArchetypeProjector` runs after each answer:

1. Take current `runningScore` from answered questions
2. Assume remaining questions will score `2.5` (the average of 1–4) — this is the neutral assumption
3. Projected total = `runningScore + (unansweredCount × 2.5)`
4. Map projected total through archetype assignment rules
5. Set `trendingArchetypeId` accordingly

This produces a reasonable projection after Q1, and becomes increasingly accurate as questions are completed.

---

### 6.5 Scoring: Refine and Update Modes

In `refine` mode: no rescoring of archetype. Answers add depth data to `IntelligenceProfileContext` but do not change `totalScore` or `archetypeId`. The archetype is locked.

In `update` mode: 3–4 selected core questions are re-answered. Their new scores replace the old scores for those question IDs in `answers[]`. `totalScore` is recalculated from all answers (prior + updated). If the new total crosses an archetype boundary, `previousArchetypeId` is set and the change reveal is shown.

In `retake` mode: all answers are replaced. Profile treated as a fresh core completion with incremented `profileVersion`.

---

## 7. Progressive Disclosure Plan

### 7.1 Completion Depth Model

| Depth | Trigger | Completeness % | Questions Answered |
|---|---|---|---|
| `none` | Default state | 0% | 0 |
| `core` | 6 core questions complete | 40% | 6 |
| `refined` | 3 refine questions complete | 70% | 9 |
| `full` | 5 extended questions complete | 100% | 14 |

---

### 7.2 Refine My Profile (core → refined, 40% → 70%)

**Purpose:** Deepen personalization data for M1 Intelligence. No archetype change. Entry via settings page bottom sheet.

**Three refinement questions (draft):**

**R1 — Investment Experience**
> When it comes to investing, which description fits you best right now?

| Option | Text |
|---|---|
| A | I'm fairly new — I'm still learning how markets work |
| B | I've been investing for a few years, I understand the basics |
| C | I'm experienced and comfortable with complex strategies |
| D | I actively research and manage my own portfolio |

**R2 — Primary Goal Timeframe**
> What's your most important financial goal, and roughly when do you need to reach it?

| Option | Text |
|---|---|
| A | Within 3 years — it's a near-term priority (house deposit, education, etc.) |
| B | 3–7 years out — medium-term planning |
| C | 7–15 years — retirement or long-term wealth building |
| D | 15+ years — I'm thinking about generational wealth or very long-term growth |

**R3 — Income Stability**
> Which best describes your income situation over the next 2–3 years?

| Option | Text |
|---|---|
| A | Variable or uncertain — freelance, contract, or at-risk employment |
| B | Stable but with limited upside — salaried, unlikely to change significantly |
| C | Stable with growth potential — salary increases or growing business income expected |
| D | Multiple income streams — I'm not dependent on a single source |

**Outcome:** `completionDepth` updates to `'refined'`; `refinedCompletedAt` is set. M1 Intelligence receives updated signals (`investmentExperience`, `goalTimeframe`, `incomeStability`). Post-completion: `PostRefinementInsight` appears in chat immediately.

---

### 7.3 Extended Refinement (refined → full, 70% → 100%)

**Purpose:** Maximum personalisation. 5 additional questions. Accessible from the "Refine my profile" sheet after `refined` state, or as a dedicated "Complete my profile" CTA that appears when `completionDepth === 'refined'`.

**Five extended questions (draft):**

**E1 — Values Alignment**
> Are there certain types of investments you'd want to avoid for ethical or personal reasons?

| Option | Text |
|---|---|
| A | Not particularly — returns matter more than values alignment for me |
| B | I'd avoid a small number of sectors (e.g., tobacco, weapons) if it's easy to do so |
| C | Yes — I care about ESG alignment and want my portfolio to reflect my values |
| D | This is very important to me; I'd accept lower returns for a values-aligned portfolio |

**E2 — Tax Sensitivity**
> How much does minimising your tax exposure factor into your investment decisions?

| Option | Text |
|---|---|
| A | I don't really think about it — I focus on gross returns |
| B | I'm aware of it but it doesn't drive my decisions |
| C | It's a real factor — I prefer tax-efficient structures where possible |
| D | It's a top priority — I actively structure my investments around tax efficiency |

**E3 — Withdrawal Timeline**
> At what age do you expect to start drawing income from your investment portfolio?

| Option | Text |
|---|---|
| A | Within the next 10 years |
| B | 10–20 years from now |
| C | 20–30 years from now |
| D | I don't plan to draw down — this is legacy/estate planning |

**E4 — Reaction to Gains**
> If your portfolio significantly outperformed expectations — say, up 40% in a year — what would you do?

| Option | Text |
|---|---|
| A | Rebalance aggressively — take profits and de-risk |
| B | Take some profits off the table, keep the rest invested |
| C | Leave it — don't interfere with what's working |
| D | Consider putting more in while momentum is strong |

**E5 — Portfolio Size Context**
> Roughly what portion of your total net worth does this investment portfolio represent?

| Option | Text |
|---|---|
| A | Most of it — this is my primary financial asset |
| B | A significant portion but I have other assets (property, pension, etc.) |
| C | A smaller portion — I have substantial assets elsewhere |
| D | A relatively minor portion — I can treat this as high-risk capital |

**Outcome:** `completionDepth` updates to `'full'`; `fullCompletedAt` is set. CompletenessMeter reaches 100%. M1 Intelligence unlocks the richest personalisation layer.

---

### 7.4 Update My Profile (settings-triggered, may change archetype)

**Purpose:** User's circumstances have changed meaningfully. Uses 3–4 of the most impactful core questions. May result in archetype change.

**Questions selected for update flow** (the highest-signal core questions):
- Q3 (Ability — long freeze): most sensitive to life change
- Q5 (Need — the gap): most sensitive to goal revision
- Q4 (Ability — expensive month): reflects current financial stability
- Optionally Q1 (Behavioral) if recent market events suggest a review

**Flow:**
1. User opens "Update my profile" bottom sheet
2. 3–4 questions presented within sheet (same question format, no pie chart — too complex for a sheet)
3. On completion: recalculate total score using new answers + existing answers for non-updated questions
4. Compare new `archetypeId` to `previousArchetypeId`
5. If changed: show `ArchetypeChangeReveal` → `BeforeAfterAdviceComparison`
6. If unchanged: show `SameArchetypeConfirmation` → "Still a [Archetype]" + brief reassurance copy

---

## 8. M1 Intelligence Integration Points

### 8.1 Profile Context Injection

On every chat request, the backend injects `IntelligenceProfileContext` into the AI system prompt. The AI is instructed to:

- When `hasProfile: false`: provide general financial information only; do not give specific allocation or goal advice; end responses with a gentle nudge toward completing the risk assessment
- When `hasProfile: true, completionDepth: 'core'`: personalise responses based on `archetypeId` and `signals`; reference the user's archetype naturally ("As someone who values stability…")
- When `completionDepth: 'refined' | 'full'`: use richer signals (income stability, timeframe, experience level) for deeper personalisation; more specific recommendations are unlocked

---

### 8.2 Attribution Tag Logic

The AI response payload includes an optional `attributionTags[]` field. The AI is instructed to populate this when a specific profile dimension directly informed the advice given:

| Signal Used | Tag Label |
|---|---|
| `behavioralTolerance` | "Based on your risk comfort level" |
| `abilityToTakeRisk` | "Based on your investment timeline" |
| `needToTakeRisk` | "Based on your growth goals" |
| `archetypeId` | "Personalised for your [Archetype Name] profile" |
| `incomeStability` (refined) | "Based on your income stability data" |
| `goalTimeframe` (refined) | "Based on your time horizon" |

Tags render as teal pills beneath the relevant AI message bubble. Maximum 2 tags per message to avoid visual clutter.

---

### 8.3 Suggested Prompts — Adaptive Logic

| User State | Suggested Prompts |
|---|---|
| No profile | "What is diversification?", "How do index funds work?", "What's the difference between stocks and bonds?" |
| Core profile — Steady Protector | "How do I protect my portfolio in a downturn?", "What are the safest investment types?", "Should I hold more bonds?" |
| Core profile — Balanced Optimizer | "How do I rebalance my portfolio?", "What's a good mix of stocks and bonds for my situation?", "When should I shift toward more equities?" |
| Core profile — Growth Seeker | "Which sectors are best for long-term growth?", "How much volatility should I expect?", "What's a good international equity allocation?" |
| Core profile — Strategic Maximizer | "How do I use alternatives to reduce correlation?", "What's the role of private equity for my situation?", "How should I think about leverage?" |
| Refined profile | Prompts become more specific; reference timeframe and income signals from refinement answers |

Suggested prompts are defined as static data per archetype in a `suggestedPrompts.config.ts` file — not AI-generated — for predictability and speed.

---

### 8.4 Chat FTUE — Inline Prompt Design

After the AI's first response:

```
┌─────────────────────────────────────────────────────┐
│  Before I give you personalised advice...           │
│                                                     │
│  To unlock advice tailored to your situation, I    │
│  need to understand your risk profile. It takes    │
│  about 2 minutes.                                   │
│                                                     │
│  [Start my risk assessment]   [Maybe later]         │
└─────────────────────────────────────────────────────┘
```

"Maybe later" increments `ftuePromptDismissCount`. After 3 dismissals, the inline prompt stops appearing; only the `ProfileNudgeBanner` remains (less intrusive, top of chat). The banner itself can be permanently dismissed.

---

### 8.5 Post-Refinement Insight

Triggered once, immediately after `completionDepth` transitions from `core` → `refined` or `refined` → `full`. The AI generates a short (3–4 sentence) personalised snippet referencing the new profile data specifically. This is surfaced as a special message type in the chat thread with a distinct visual treatment (tinted background, "New insight" badge).

Example copy direction (AI-generated, not hardcoded):
> "Now that I know you have a 15-year investment horizon and a stable income with growth potential, I can be more specific. For someone in your position — a Growth Seeker with strong near-term financial stability — I'd suggest leaning into global equity exposure while keeping a modest bond allocation as a behavioural buffer. Your timeline gives you room to absorb short-term volatility without panic-selling pressure."

---

### 8.6 Before/After Advice Comparison (Post-Update)

Shown within the update/refine bottom sheet after completion, and also surfaced in chat as a `PostRefinementInsight`. Structure:

```
Before ──────────────────── After
"Here's a balanced mix of   "Given your new 20-year
stocks and bonds suitable   horizon and higher growth
for moderate risk profiles" need, I'd suggest tilting
                            more heavily toward global
                            equities with a smaller
                            bond buffer."
```

Before text: a representative snippet of generic advice the user would have received without a profile (or with their old profile). After text: AI-generated using the new profile context. The before/after is a static comparison card — not two separate live AI calls — to ensure the contrast is legible and controlled.

---

## 9. Settings Page Layout

### 9.1 Page Structure

```
/settings/financial-profile
│
├── [Page Header]
│     "Financial Profile"
│     Subtitle: "Your profile powers personalised advice in M1 Intelligence"
│
├── [ProfileCard]
│     ┌──────────────────────────────────────────────┐
│     │  ⚖️  Balanced Optimizer                       │
│     │  "You balance caution with ambition"         │
│     │                                              │
│     │  [Medium Tolerance]  [Medium Capacity]       │
│     │                                              │
│     │  Profile completeness                        │
│     │  ████████████░░░░░░  70%                     │
│     │                                              │
│     │  ✓ Advice active  ·  Last updated Feb 14     │
│     └──────────────────────────────────────────────┘
│
├── [ProfileActionButtons]
│     [Refine my profile]   [Update my profile]
│     (Opens RefineSheet)   (Opens UpdateSheet)
│
├── [AllocationSummaryCard]
│     Mini pie chart + slice labels + disclaimer
│
├── [M1 Intelligence Preview]
│     "Here's how your profile is shaping your advice:"
│     [Short advice snippet from most recent personalised response]
│     [Open M1 Intelligence →]
│
├── ── ── ── ── ── ── ── ── [Divider] ── ── ── ── ── ──
│
└── [FullRetakeSection]   ← visually de-emphasised, lower contrast
      "Only recommended if your financial situation has
       fundamentally changed — like retirement, a major
       inheritance, or a career change."
      [Retake full assessment ↗]  ← subtle link style, not a button
```

---

### 9.2 Component Responsibilities on This Page

| Component | Reads from | Notes |
|---|---|---|
| `ProfileCard` | `riskProfileStore.profile` | Archetype ID maps to name, tagline, emoji, colour |
| `CompletenessMeter` | `profile.completionPercent` | Animates on page load if recently updated |
| `AdviceStatusIndicator` | `profile.compliance.personalizedAdviceUnlocked` | |
| `ProfileActionButtons` | `profile.completionDepth` | "Refine" greyed if `depth === 'full'`; shows "Profile complete" state |
| `AllocationSummaryCard` | `profile.allocation` | Smaller version of reveal screen pie |
| `FullRetakeSection` | Always visible | Intentionally low visual weight |

---

### 9.3 Bottom Sheet Internal Layout (Refine & Update)

Sheets open from the bottom with a 60vh max height, draggable handle at top.

```
[Drag handle]
─────────────────────────────────────────
  Refine my profile  (or: Update my profile)
  Question 1 of 3
  ●──○──○

  [Question text — same card style as core questionnaire]
  [4 answer options — same styling]

  [Continue →]
─────────────────────────────────────────
```

No pie chart or archetype strip in the sheet — the focused, smaller format trades the visualisation for simplicity. Progress dots replace the bar indicator.

---

## 10. Edge Cases

### 10.1 User Abandons Mid-Questionnaire

**Detection:** User navigates away (browser back, direct URL change, tab close) while `questionnaireSessionStore.isComplete === false`.

**Behaviour:**
- Session saved to `sessionStorage` on every answer (automatic, not user-triggered)
- On return to `/risk-profile/questionnaire` with matching session: modal prompt — "You were on Question 4 of 6. Continue where you left off, or start over?"
  - "Continue" → restores session, resumes from last answered question
  - "Start over" → clears session, starts fresh
- If session is older than 24 hours on return: discard it, start fresh (stale answers may not reflect current thinking)
- Abandonment at Q1 (first question): no session to restore; start fresh
- Profile is **not written to the server** until the complete session is confirmed on the reveal screen CTA

---

### 10.2 User Scores on Archetype Boundary

**Scenario:** Total score = 10 (Steady/Balanced boundary) or 15 (Balanced/Growth) or 20 (Growth/Strategic).

**Assignment rule:** Lower archetype wins (conservative default). This is documented in compliance records.

**Update flow boundary sensitivity:** If a user's current score is within 2 points of a boundary, a flag `isNearBoundary: true` is set on the profile. The update flow prompts all 4 questions (not 3) to get a cleaner signal. The UX does not surface this flag to users.

**Archetype strip during questionnaire:** Trending projection may flip between two adjacent archetypes when score is near a boundary. The strip shows the lower archetype as trending to avoid over-promising the more exciting result.

---

### 10.3 First-Time vs Returning User

| User State | Behaviour |
|---|---|
| No profile, first app session | `RiskProfileGate` redirects to questionnaire when triggered; FTUE prompt appears in chat after first message |
| Has profile, returning | Gate passes through; questionnaire never triggered again (unless update/retake explicitly chosen) |
| Has profile, stale (>12 months) | Passive nudge appears in Financial Profile settings: "Your profile is over a year old. Consider updating it." — never blocking |
| Has profile, `personalizedAdviceUnlocked: false` (edge case — profile saved but compliance flag not set) | Treated as no profile for compliance purposes; AI responds generically; settings page shows an alert |

---

### 10.4 Add Account Flow — Profile Already Exists

On `AccountTypeSelector` selection, `RiskProfileGate` checks `riskProfileStore.profile`:

If profile exists → skip questionnaire entirely → show a brief (1-screen) confirmation:
> "Your [Archetype Name] profile will guide this account. You can update your profile at any time in Financial Profile settings."

Single CTA: "Open [account type] account →". This avoids unnecessary friction for returning users.

---

### 10.5 FTUE Prompt Dismissal Handling

| Dismissal Count | Behaviour |
|---|---|
| 1 | Prompt not shown for remainder of session; shown again next session |
| 2 | Prompt shown once more on next session with adjusted copy: "Just 2 minutes to unlock personalised advice" |
| 3 | Inline prompt permanently suppressed; only `ProfileNudgeBanner` (top of chat, low visual weight) remains |
| Banner dismissed | No further nudges; user can find the flow from settings |

Dismissal count stored in user account (not just local storage) so it persists across devices.

---

### 10.6 Update Flow Results in Same Archetype

Score recalculation produces the same `archetypeId`. Flow:

1. Show `SameArchetypeConfirmation` screen within the sheet
2. Copy: "Still a [Archetype Name] [emoji]" — reassuring, not negative
3. Subtext: "Your answers have been updated and M1 Intelligence now has a more precise picture of your situation."
4. No before/after archetype reveal
5. If refined answers changed meaningfully (e.g., income stability score changed): still surface `PostRefinementInsight` in chat

---

### 10.7 Network Error Mid-Questionnaire

- Answers are recorded in `sessionStore` locally before any API call
- No API call is made during the questionnaire — only on final submission at reveal screen CTA
- If the final `POST /api/v1/risk-profile` fails:
  - Show error toast: "We couldn't save your profile. Try again?"
  - Keep session intact in `sessionStorage`
  - Retry CTA available
  - Do not navigate away from the reveal screen
  - If retry fails 3×: allow user to continue with a note that their profile will sync when connectivity is restored (optimistic local save, sync on next session load)

---

### 10.8 User Updates Profile in Another Session/Tab

- On `GET /api/v1/risk-profile` at app load, compare `profileVersion` to last known version
- If version mismatch detected: refresh `riskProfileStore` silently
- If user is mid-questionnaire in one tab and profile is updated in another: show toast "Your profile was updated in another session. Starting over to stay in sync." and clear the current session

---

### 10.9 Post-Launch: Archetype Change After Account Opening

Out of scope for the questionnaire flow itself, but flagged for the investment team: if a user's archetype changes via update after account opening, this may require account re-papering or advisor review. The app should surface a note in the profile settings: "Your profile has changed since you opened your account. Speak with an M1 advisor to review your allocation." Implementation of this flag is post-launch.

---

## 11. Assumptions & Open Questions

### Assumptions Made

1. **Scoring is equal-weighted.** All six questions contribute equally to the total score. If the investment team wants dimension-weighted scoring (e.g., behavioral tolerance counts 1.5× more), the `scoreCalculator` utility will need a weight map. Flagged for discussion.

2. **Archetype assignment is purely score-based.** The brief mentions "Low tolerance OR low capacity" for Steady Protector — this OR logic is not straightforward with a linear total score. I've assumed the linear total handles this adequately. If dimension-specific override rules are needed (e.g., any single dimension scoring ≤3 forces a lower archetype), the `archetypeResolver` needs branching logic.

3. **The FTUE triggers on the first message regardless of content.** As specified for demo. Production may require intent classification.

4. **No authentication flow is scoped here.** User identity and auth token are assumed to be in place.

5. **Bottom sheets do not update the URL.** If the product team wants deep-linkable sheet states (e.g., share a link to the refine flow), hash routing should be added. Flagged as a future enhancement.

6. **Attribution tags are AI-generated, not rule-based.** The AI decides which tags to attach. If consistency is a concern (compliance may require deterministic tagging), a rule-based tagging layer on the backend can be added.

7. **"Before" content in before/after comparisons is static.** It uses a representative sample of generic advice, not the user's actual prior AI responses. This is more controllable and avoids surfacing potentially poor prior responses.

8. **The 40/70/100% completion percentages are fixed.** These match the spec. The product team may want to make these configurable without a deploy.

### Open Questions for Product / Investment Team

1. **Allocation table values:** The illustrative percentages in section 6.3 need to be replaced with investment-team-approved values before launch. Who owns this sign-off?

2. **Boundary rule:** Is "lower archetype wins at boundary scores" the correct regulatory position, or should ties resolve upward?

3. **Dimension weighting:** Should behavioral tolerance, ability, and need be equally weighted in scoring?

4. **Update question selection:** The 3–4 questions chosen for the update flow are assumptions. Which questions does the investment or compliance team consider highest-signal for a profile review?

5. **Compliance consent:** Does the completion of the core flow constitute implicit consent to use profile data for personalised advice, or is explicit consent language and a checkbox required?

6. **Profile staleness:** Is 12 months the right threshold for the "profile may be outdated" nudge, or does the compliance team have a different requirement?

7. **Extended refinement placement:** The spec mentions 5 additional questions reaching 100% — should these be accessible immediately after the first 3 refine questions in a single session, or gated by a separate CTA and a waiting period?

8. **AI model context:** What is the maximum context window available for injecting `IntelligenceProfileContext` alongside the user's conversation history? This determines how much profile detail can be passed.

---

## 12. Projected Net Worth — Implementation Plan

### Overview

A personal finance feature spanning two surfaces:

1. **Home Module** — high-level snapshot with a CTA to go deeper
2. **Projected Net Worth Detail Page** — full planning, scenario, and stress-testing experience

---

### Data Sources

| Source                        | What it provides                                                     |
| ----------------------------- | -------------------------------------------------------------------- |
| Balance sheet page            | All assets & liabilities → current net worth starting point          |
| Cashflow page                 | Income & expense structure → spending assumptions                    |
| Platform transfer data        | Recurring & one-time contribution amounts → contribution baseline    |
| User inputs (this experience) | Retirement income (SS, pension), milestone goals, scenario overrides |


---

### Projection Model Logic

1. Start from **current net worth** (today)
2. Apply contributions + asset growth at **rate of return** each period
3. At **retirement age**: stop contributions, begin drawing down at **spending rate**, offset by retirement income (SS + pension)
4. At each **goal milestone**: subtract outflow; if asset-acquiring goal, add asset value back into net worth
5. End calculation at **longevity age**

**Default assumptions**

| Variable                   | Default            |
| -------------------------- | ------------------ |
| Rate of return             | 6%                 |
| Inflation rate             | 2.5%               |
| Retirement age             | 65                 |
| Longevity age              | 95                 |
| Spending rate (retirement) | 4% withdrawal rate |


---

### Surface 1 — Home Module

#### Components

- **Current net worth** — hero number (sum of assets minus liabilities)
- **Projected net worth** — single number at longevity age using default assumptions
- **Sparkline chart** — non-interactive curve from today → longevity age with a marker at retirement age
- **CTA button** — "View Your Full Projection" → navigates to detail page
- **Insight callout** (conditional) — "Based on your current savings rate, you may be able to retire at [age]." Only shown when the platform can infer a meaningful early retirement age.

#### Design Principles

- Net worth numbers are the visual hero
- Chart is ambient — communicates trajectory, not detail
- Insight callout is optional; never shown if inference is not confident

---

### Surface 2 — Projected Net Worth Detail Page

#### 2.1 Chart

**Axes**

- X: User's age (current age → longevity age)
- Y: Net worth in dollars

**Lines**

- **Solid line** — active/current scenario
- **Dotted line** — baseline scenario (always visible for comparison; never modified by stress tests)

**Anchor Pins (editable)**

- Retirement pin — default age 65, labeled "Retirement"
- End of Plan pin — default age 95, labeled "End of Plan"

**Milestone Pins**

- Shown on the solid line at the target age
- Hover tooltip: milestone name, user's age, projected net worth (active + baseline)
- Financial goal milestones dip the net worth line at that age; asset-acquiring goals add value back going forward

**Insight Callout on Chart**

- If savings rate supports early retirement: "Based on your savings rate, you could retire at [age]."
- Clicking the callout proposes updating the retirement pin to that age (user confirms)

---

#### 2.2 Milestones & Goals

**Default milestones (cannot be deleted)**

- Retirement (default: 65) — age is editable
- End of Plan / Longevity (default: 95) — age is editable

**User-added milestone types**

| Type           | Description                                      | Affects chart?                                 |
| -------------- | ------------------------------------------------ | ---------------------------------------------- |
| Life Event     | e.g. have a child, get married, start a business | Only if assigned a dollar value                 |
| Financial Goal | e.g. buy a house, pay off loans, fund college    | Yes — requires name, target age, dollar amount  |


**Interactions**

- Add via "+" button or inline CTA on chart
- Edit / delete via pin hover state or side panel
- Reorder by changing the target age

##### Add Milestone Modal

Triggered when user taps "+" button or "Add Milestone" CTA. Modal follows a progressive disclosure flow.

**Step 1 — Choose Category**

User selects between:

- **Financial Goal** — Buy a home, pay off debt, fund education, etc.
- **Life Event** — Have a child, get married, start a business, etc.

**Step 2 — Choose Type**

Based on category selection, user picks from preset templates or "Custom Goal/Event."

**Step 3 — Input Details**

Dynamic form based on selected type. All types share common fields:

| Field | Type | Required |
| ----- | ---- | -------- |
| Name | Text (pre-filled based on type) | Yes |
| Target age or year | Age slider or year picker | Yes |

Additional fields vary by milestone type (see templates in plan).

---

#### 2.3 Retirement Income Setup

One-time optional setup, accessible from a settings panel or onboarding step within the experience.

| Field           | Type                           | Notes                              |
| --------------- | ------------------------------ | ---------------------------------- |
| Social Security | Monthly benefit (manual input) | Applied from retirement age onward |
| Pension         | Monthly benefit (manual input) | Applied from retirement age onward |

- Not pulled from connected accounts — manual only
- Editable at any time
- Reduces drawdown rate in retirement, slowing net worth decline

---

#### 2.4 Contribution Sensitivity

- Platform pre-fills current recurring contribution amount from transfer data
- Slider or input field to adjust monthly contribution
- Solid (active) line updates in real time as user adjusts
- Dotted baseline line stays fixed
- Summary stat: "At this rate, projected net worth at [longevity age] is $[X] vs. baseline $[Y]"

---

#### 2.5 Scenarios

**Baseline scenario**

- Always present; always shown as the dotted line
- Default assumptions, no modifications
- Cannot be deleted

**Active scenario**

- Shown as the solid line
- One active scenario at a time (no third line)
- Selectable via dropdown or tab at the top of the page
- Each scenario has a name (e.g. "Early Retirement Plan", "Aggressive Savings")

**Per-scenario editable variables**

- Retirement age
- Longevity age
- Rate of return
- Inflation rate
- Spending rate in retirement
- Contribution amount
- Retirement income inputs (SS, pension)

**Creating a new scenario**

- "New Scenario" button → prompts for a name → clones current assumptions as a starting point

---

#### 2.6 Stress Testing

**3 Quick-Apply Presets**

| Preset           | What it does                                                                       |
| ---------------- | ---------------------------------------------------------------------------------- |
| Market Crash     | 30% portfolio drop at a user-selected age, then recovers at default rate of return |
| Job Loss         | 6-month gap in contributions and income at a user-selected age                     |
| Early Retirement | Shifts retirement age 5 years earlier than the active scenario's current setting   |

- One-click apply; modifies the active scenario's solid line only
- Baseline dotted line remains unchanged for comparison

**Customize Assumptions Modal**

Accessible via "Customize Assumptions" button. Sliders or inputs for:

- Rate of return (default: 6%)
- Inflation rate (default: 2.5%)
- Spending rate in retirement (default: 4%)
- Retirement age (synced with retirement pin)
- Longevity age (synced with end of plan pin)
- All changes apply to active scenario only
- Chart updates in real time as values change
- Modal has a "Reset to Defaults" option

---

### Component Inventory (Projected Net Worth)

| Component                     | Surface                   |
| ----------------------------- | ------------------------- |
| NetWorthHero                  | Home module               |
| SparklineChart                | Home module               |
| InsightCallout                | Home module + Detail page |
| CTAButton                     | Home module               |
| ProjectionChart (interactive) | Detail page               |
| MilestonePin                  | Detail page               |
| MilestoneTooltip              | Detail page               |
| MilestoneSidePanel            | Detail page               |
| AddMilestoneModal             | Detail page               |
| MilestoneTypeSelector         | Detail page (modal)       |
| MilestoneInputForm            | Detail page (modal)       |
| ScenarioSelector              | Detail page               |
| ContributionSlider            | Detail page               |
| RetirementIncomePanel         | Detail page               |
| StressTestPresets             | Detail page               |
| CustomizeAssumptionsModal     | Detail page               |
| SummaryStatBar                | Detail page               |


---

### Open Questions (Projected Net Worth)

1. Should stress tests be saveable as named scenarios, or remain ephemeral?
2. Should Social Security estimates eventually be pulled via SSA integration, or stay manual?
3. Should the "retire at X" insight become a proactive push/email notification when savings rate crosses a threshold?
4. Is a multi-scenario view (3+ lines) worth revisiting as users mature?

---

### Implementation Phases (Projected Net Worth — Suggested)

#### Phase 1 — Foundation

- Projection model calculation engine
- Balance sheet + cashflow + transfer data integration
- Current net worth display
- Home module (hero numbers + sparkline + CTA)

#### Phase 2 — Detail Page Core

- Interactive projection chart (solid + dotted lines)
- Retirement and longevity anchor pins
- Default assumptions + customize assumptions modal
- Contribution sensitivity slider

#### Phase 3 — Milestones & Goals

- Add Milestone modal (category → type → input flow)
- Life event templates: Have a Child, Get Married, Start a Business, Career Change/Sabbatical
- Financial goal templates: Buy a Home, Buy a Car, Pay Off Debt, Fund College, Home Renovation, Major Vacation, Build Emergency Fund, Custom Goal
- Dynamic input forms per milestone type
- Pin rendering on chart
- Hover tooltips
- Edit / delete flows via side panel

#### Phase 4 — Scenarios

- Scenario data model
- Scenario selector UI
- New scenario creation flow
- Per-scenario variable overrides

#### Phase 5 — Stress Testing & Insights

- Market crash, job loss, early retirement presets
- Retirement income setup panel (SS + pension)
- Insight callout (inferred early retirement age)
- Chart callout → confirm retirement age update flow
