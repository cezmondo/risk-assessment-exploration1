import type { Question } from '../types/riskProfile'

// ─── Core Questions (6) ───────────────────────────────────────────────────────

export const CORE_QUESTIONS: Question[] = [
  // Dimension 1: Behavioral Loss Tolerance
  {
    id: 'q1',
    dimension: 'behavioral_tolerance',
    title: 'The Market Drop',
    scenario:
      'Picture this: You check your M1 portfolio one morning and it\'s down 22% — roughly $11,000 on a $50,000 account. Markets have been volatile for three weeks with no clear end in sight.',
    options: [
      {
        id: 'q1_a',
        text: 'Sell now and move to cash. I\'d rather lock in the loss than risk it getting worse.',
        score: 1,
      },
      {
        id: 'q1_b',
        text: 'Shift some of my portfolio into bonds or cash to reduce my exposure.',
        score: 2,
      },
      {
        id: 'q1_c',
        text: 'Hold. Downturns are part of investing. I\'ll stay the course and wait it out.',
        score: 3,
      },
      {
        id: 'q1_d',
        text: 'Buy more. This is exactly the kind of dip I\'ve been waiting to buy into.',
        score: 4,
      },
    ],
  },
  {
    id: 'q2',
    dimension: 'behavioral_tolerance',
    title: 'The Dinner Party',
    scenario:
      "You're at a dinner party and a friend mentions they just moved all their investments to cash because they're worried about a recession. Three other people at the table nod in agreement.",
    options: [
      {
        id: 'q2_a',
        text: "It makes me uneasy. If smart people are worried, maybe I should be too.",
        score: 1,
      },
      {
        id: 'q2_b',
        text: 'I take note and plan to review my allocation this week.',
        score: 2,
      },
      {
        id: 'q2_c',
        text: "I get it, but I tune it out. I stick to my plan regardless of what others are doing.",
        score: 3,
      },
      {
        id: 'q2_d',
        text: "I'm not worried — if anything, I'm thinking about how to position for the recovery.",
        score: 4,
      },
    ],
  },

  // Dimension 2: Ability to Take Risk
  {
    id: 'q3',
    dimension: 'ability_to_take_risk',
    title: 'The Long Freeze',
    scenario:
      'Imagine your portfolio dropped 30% and stayed there for three full years. Based on your current life situation, would you be able to leave it untouched and wait for recovery?',
    options: [
      {
        id: 'q3_a',
        text: "No — I'd likely need to start withdrawing within 6 months.",
        score: 1,
      },
      {
        id: 'q3_b',
        text: "Probably within 1–2 years if things didn't turn around, yes.",
        score: 2,
      },
      {
        id: 'q3_c',
        text: "I think so — I have enough income or savings to avoid touching it for a few years.",
        score: 3,
      },
      {
        id: 'q3_d',
        text: "Absolutely. This money isn't earmarked for anything in the next decade.",
        score: 4,
      },
    ],
  },
  {
    id: 'q4',
    dimension: 'ability_to_take_risk',
    title: 'The Expensive Month',
    scenario:
      "Picture this: In a single month, your car needs a major repair, an unexpected medical bill arrives, and your landlord raises your rent. Could your finances absorb this without you touching your investment portfolio?",
    options: [
      {
        id: 'q4_a',
        text: "No — I'd have to sell investments to cover it.",
        score: 1,
      },
      {
        id: 'q4_b',
        text: "It would be very tight, but I could probably manage with savings if I cut back.",
        score: 2,
      },
      {
        id: 'q4_c',
        text: "Yes — I have an emergency fund specifically so I don't have to touch my portfolio.",
        score: 3,
      },
      {
        id: 'q4_d',
        text: "Easily. I keep significant liquid reserves completely separate from my investments.",
        score: 4,
      },
    ],
  },

  // Dimension 3: Need to Take Risk
  {
    id: 'q5',
    dimension: 'need_to_take_risk',
    title: 'The Gap',
    scenario:
      "Think about your biggest financial goal — buying a home, retiring comfortably, building generational wealth. If your investments grew at a cautious 3–4% per year, you'd likely fall significantly short of that goal.",
    options: [
      {
        id: 'q5_a',
        text: "I'd scale back the goal before taking on more investment risk.",
        score: 1,
      },
      {
        id: 'q5_b',
        text: "I'd accept a little more risk to close part of the gap, but not aggressively.",
        score: 2,
      },
      {
        id: 'q5_c',
        text: "I need real growth to hit my goals — I'm willing to accept higher volatility for it.",
        score: 3,
      },
      {
        id: 'q5_d',
        text: "My goals require strong returns. I'm fully committed to a high-growth strategy.",
        score: 4,
      },
    ],
  },
  {
    id: 'q6',
    dimension: 'need_to_take_risk',
    title: 'The Finish Line',
    scenario:
      "Fast forward to the day you hit your savings target. What matters most to you at that point?",
    options: [
      {
        id: 'q6_a',
        text: "Protecting what I've built. I can't afford to lose it at this stage.",
        score: 1,
      },
      {
        id: 'q6_b',
        text: "A mix — some continued growth, but mostly keeping what I have.",
        score: 2,
      },
      {
        id: 'q6_c',
        text: "Keep growing. I want my money working hard even after I hit my target.",
        score: 3,
      },
      {
        id: 'q6_d',
        text: "Maximum growth. I have other income sources and don't plan to draw down my portfolio heavily.",
        score: 4,
      },
    ],
  },
]

// ─── Refinement Questions (3) — core → refined ───────────────────────────────

export const REFINE_QUESTIONS: Question[] = [
  {
    id: 'r1',
    dimension: 'refinement',
    title: 'Investment Experience',
    scenario: "When it comes to investing, which description fits you best right now?",
    options: [
      {
        id: 'r1_a',
        text: "I'm fairly new — I'm still learning how markets work.",
        score: 1,
      },
      {
        id: 'r1_b',
        text: "I've been investing for a few years and understand the basics.",
        score: 2,
      },
      {
        id: 'r1_c',
        text: "I'm experienced and comfortable with complex strategies.",
        score: 3,
      },
      {
        id: 'r1_d',
        text: "I actively research and manage my own portfolio.",
        score: 4,
      },
    ],
  },
  {
    id: 'r2',
    dimension: 'refinement',
    title: 'Primary Goal Timeframe',
    scenario: "What's your most important financial goal, and roughly when do you need to reach it?",
    options: [
      {
        id: 'r2_a',
        text: "Within 3 years — it's a near-term priority (house deposit, education, etc.).",
        score: 1,
      },
      {
        id: 'r2_b',
        text: "3–7 years out — medium-term planning.",
        score: 2,
      },
      {
        id: 'r2_c',
        text: "7–15 years — retirement or long-term wealth building.",
        score: 3,
      },
      {
        id: 'r2_d',
        text: "15+ years — I'm thinking about generational wealth or very long-term growth.",
        score: 4,
      },
    ],
  },
  {
    id: 'r3',
    dimension: 'refinement',
    title: 'Income Stability',
    scenario: "Which best describes your income situation over the next 2–3 years?",
    options: [
      {
        id: 'r3_a',
        text: "Variable or uncertain — freelance, contract, or at-risk employment.",
        score: 1,
      },
      {
        id: 'r3_b',
        text: "Stable but with limited upside — salaried, unlikely to change significantly.",
        score: 2,
      },
      {
        id: 'r3_c',
        text: "Stable with growth potential — salary increases or growing business income expected.",
        score: 3,
      },
      {
        id: 'r3_d',
        text: "Multiple income streams — I'm not dependent on a single source.",
        score: 4,
      },
    ],
  },
]

// ─── Extended Questions (5) — refined → full ─────────────────────────────────

export const EXTENDED_QUESTIONS: Question[] = [
  {
    id: 'e1',
    dimension: 'extended',
    title: 'Values Alignment',
    scenario: "Are there certain types of investments you'd want to avoid for ethical or personal reasons?",
    options: [
      {
        id: 'e1_a',
        text: "Not particularly — returns matter more than values alignment for me.",
        score: 1,
      },
      {
        id: 'e1_b',
        text: "I'd avoid a small number of sectors (e.g., tobacco, weapons) if it's easy to do so.",
        score: 2,
      },
      {
        id: 'e1_c',
        text: "Yes — I care about ESG alignment and want my portfolio to reflect my values.",
        score: 3,
      },
      {
        id: 'e1_d',
        text: "This is very important to me; I'd accept lower returns for a values-aligned portfolio.",
        score: 4,
      },
    ],
  },
  {
    id: 'e2',
    dimension: 'extended',
    title: 'Tax Sensitivity',
    scenario: "How much does minimising your tax exposure factor into your investment decisions?",
    options: [
      {
        id: 'e2_a',
        text: "I don't really think about it — I focus on gross returns.",
        score: 1,
      },
      {
        id: 'e2_b',
        text: "I'm aware of it but it doesn't drive my decisions.",
        score: 2,
      },
      {
        id: 'e2_c',
        text: "It's a real factor — I prefer tax-efficient structures where possible.",
        score: 3,
      },
      {
        id: 'e2_d',
        text: "It's a top priority — I actively structure my investments around tax efficiency.",
        score: 4,
      },
    ],
  },
  {
    id: 'e3',
    dimension: 'extended',
    title: 'Withdrawal Timeline',
    scenario: "At what age do you expect to start drawing income from your investment portfolio?",
    options: [
      {
        id: 'e3_a',
        text: "Within the next 10 years.",
        score: 1,
      },
      {
        id: 'e3_b',
        text: "10–20 years from now.",
        score: 2,
      },
      {
        id: 'e3_c',
        text: "20–30 years from now.",
        score: 3,
      },
      {
        id: 'e3_d',
        text: "I don't plan to draw down — this is legacy/estate planning.",
        score: 4,
      },
    ],
  },
  {
    id: 'e4',
    dimension: 'extended',
    title: 'Reaction to Gains',
    scenario: "If your portfolio significantly outperformed expectations — say, up 40% in a year — what would you do?",
    options: [
      {
        id: 'e4_a',
        text: "Rebalance aggressively — take profits and de-risk.",
        score: 1,
      },
      {
        id: 'e4_b',
        text: "Take some profits off the table, keep the rest invested.",
        score: 2,
      },
      {
        id: 'e4_c',
        text: "Leave it — don't interfere with what's working.",
        score: 3,
      },
      {
        id: 'e4_d',
        text: "Consider putting more in while momentum is strong.",
        score: 4,
      },
    ],
  },
  {
    id: 'e5',
    dimension: 'extended',
    title: 'Portfolio Size Context',
    scenario: "Roughly what portion of your total net worth does this investment portfolio represent?",
    options: [
      {
        id: 'e5_a',
        text: "Most of it — this is my primary financial asset.",
        score: 1,
      },
      {
        id: 'e5_b',
        text: "A significant portion but I have other assets (property, pension, etc.).",
        score: 2,
      },
      {
        id: 'e5_c',
        text: "A smaller portion — I have substantial assets elsewhere.",
        score: 3,
      },
      {
        id: 'e5_d',
        text: "A relatively minor portion — I can treat this as high-risk capital.",
        score: 4,
      },
    ],
  },
]

// ─── Update Questions (subset of core) ────────────────────────────────────────

export const UPDATE_QUESTION_IDS = ['q3', 'q4', 'q5', 'q1']

export const getUpdateQuestions = (): Question[] =>
  CORE_QUESTIONS.filter((q) => UPDATE_QUESTION_IDS.includes(q.id))
