// =============================================================
// Full inner-page config: Caregiver Matching / Retention  (/caregiver-retention)
// Pillar: Keep your people
// Follows the same shape as denialPrevention.js. `compute` fields are real
// functions receiving (inputs, priorOutputs).
// =============================================================

const caregiverRetention = {
  meta: {
    title: 'AI Caregiver Matching & Retention for Home Care Agencies | TekRevol',
    description:
      'Caregiver turnover costs the average agency $171,600 a year. AI matching and churn-risk prediction that keeps caregivers longer. Calculate what your turnover is costing you.',
  },

  hero: {
    breadcrumb: ['Home', 'Keep your people', 'Caregiver matching & retention'],
    eyebrow: 'Workforce',
    h1: 'You can’t out-recruit a leaky bucket',
    sub: 'Caregiver turnover runs near 79% industry-wide, the average replacement costs $2,600, and 80% of new hires leave inside their first 100 days. You’re recruiting at full speed just to stand still. AI matches caregivers to the clients they’ll stay with — and flags the ones at risk of walking before they do.',
    primaryCta: { label: 'Calculate my turnover cost', target: '#calculator' },
    secondaryCta: { label: 'Book a free audit', target: '#book' },
    stats: [
      { n: '79', accent: '%', label: 'annual turnover' },
      { n: '$2,600', accent: '', label: 'to replace one caregiver' },
      { n: '80', accent: '%', label: 'quit within 100 days' },
    ],
  },

  problem: {
    kicker: 'The number nobody puts on the board',
    h2: 'Turnover is the most expensive line item you never see',
    body: "Every agency knows turnover is bad. Few have multiplied it out. At industry rates, a hundred-caregiver agency is paying six figures a year just to replace people — and that's before the revenue lost to visits you couldn't cover and clients who left when their caregiver did. The brutal part is where it happens: most of the loss is in the first hundred days, often because the match was wrong from day one. You're not failing to recruit. You're failing to keep.",
    cards: [
      {
        title: 'The first 100 days are a sieve',
        body: '80% of caregivers who leave do so in their first few months — usually a mismatch on schedule, location, or the client themselves that was baked in before they ever started.',
      },
      {
        title: 'Bad matches quit',
        body: 'A caregiver placed an hour from home, or with a client whose needs don’t fit their skills, doesn’t last. Manual matching optimizes for “who’s available,” not “who will stay.”',
      },
      {
        title: 'The cost compounds quietly',
        body: 'Each departure is a recruiting spend, an uncovered shift, and sometimes a client who leaves too. Multiply it across the roster and it’s the biggest cost you’ve never line-itemed.',
      },
    ],
  },

  howItWorks: {
    kicker: 'How matching & retention works',
    h2: 'Match for fit, then catch the risk early',
    steps: [
      {
        title: 'Match on what makes people stay',
        body: 'Skill, location, language, schedule, and client preference — so placements are built to last, not just to fill the slot today.',
      },
      {
        title: 'Flag churn risk before it’s a resignation',
        body: 'The system watches the signals that precede a departure and surfaces at-risk caregivers while you can still act.',
      },
      {
        title: 'Route the right intervention',
        body: 'A check-in, a schedule fix, a reassignment — the system points you to the move that keeps the caregiver before they’re already gone.',
      },
    ],
  },

  calculator: {
    kicker: 'Run your numbers',
    h2: 'What is turnover actually costing you?',
    sub: 'Move the sliders to match your agency. This puts a dollar figure on the replacement bill you’re paying today — and what even a modest reduction would put back.',
    config: {
      inputs: [
        { key: 'caregivers', label: 'Total caregivers', min: 20, max: 500, step: 10, default: 100, format: 'integer' },
        { key: 'turnoverRate', label: 'Current annual turnover', min: 40, max: 100, step: 1, default: 77, format: 'percent' },
        { key: 'replaceCost', label: 'Cost to replace one', min: 2000, max: 5000, step: 100, default: 2600, format: 'currency' },
        { key: 'reductionPoints', label: 'Turnover reduction (points)', min: 3, max: 20, step: 1, default: 10, format: 'integer' },
      ],
      outputs: [
        {
          key: 'currentCost',
          label: 'Current turnover cost / yr',
          format: 'currency',
          compute: (i) => i.caregivers * (i.turnoverRate / 100) * i.replaceCost,
        },
        {
          key: 'fewerDepartures',
          label: 'Fewer departures / yr',
          format: 'integer',
          compute: (i) => i.caregivers * (i.reductionPoints / 100),
        },
        {
          key: 'annualSavings',
          label: 'Annual savings',
          format: 'currency',
          compute: (i, o) => o.fewerDepartures * i.replaceCost,
        },
      ],
      assumptionsNote:
        'Industry turnover runs 75–79%; replacement averages $2,600 per caregiver (Activated Insights / PHI). Reduction shown as percentage-point improvement on your current rate. Matching and retention tooling correlates with lower turnover; your audit produces your number.',
    },
    cta: {
      headlineKey: 'annualSavings',
      headlineLabel: 'Estimated annual savings',
      heading: 'That’s what the bucket is leaking. Here’s the next step.',
      body: 'A free 30-minute audit looks at your real turnover and where in the first 100 days you’re losing people — and what better matching would save.',
      button: 'Book my free audit',
    },
  },

  outcomes: {
    kicker: 'What this changes',
    h2: 'Keep more caregivers, cover more visits',
    cards: [
      {
        big: 'Fewer',
        unit: '',
        label: 'First-100-day exits',
        desc: 'Better matching attacks the loss where it actually happens — the early mismatch that was set before day one.',
      },
      {
        big: '$171,600',
        unit: '',
        label: 'Average turnover bill, reduced',
        desc: 'Even a modest percentage-point improvement compounds into real money across a full roster.',
      },
      {
        big: 'More',
        unit: '',
        label: 'Visits you can cover',
        desc: 'Caregivers who stay are shifts you can staff and clients you don’t lose to disruption.',
      },
    ],
  },

  faq: {
    kicker: 'Before you book',
    h2: 'Questions about matching & retention',
    items: [
      {
        q: 'Can software really reduce turnover, or is that just us?',
        a: 'Software doesn’t replace good management, but matching for fit and catching risk early addresses the most preventable churn — the early mismatch. We frame the calculator on industry-reported correlations, and the audit grounds it in your real numbers rather than a promise.',
      },
      {
        q: 'Does this work with my scheduling system?',
        a: 'In most cases, yes — it sits on top of the scheduling and EVV tools you already run. The audit confirms what connects.',
      },
      {
        q: 'What signals predict churn?',
        a: 'Patterns in schedule changes, shift acceptance, location fit, and tenure, among others. The point isn’t a black box — it’s surfacing at-risk caregivers early enough that a human can act.',
      },
      {
        q: 'How is this different from just hiring more?',
        a: 'Hiring faster fills a leaking bucket; this slows the leak. The cheapest caregiver is the one you keep, and retention is where the math actually works.',
      },
    ],
  },

  finalCta: {
    h2: 'Stop paying to replace the people you could have kept',
    body: 'Book a free workflow audit and see what your turnover is really costing — and what keeping more caregivers would put back.',
    primaryCta: { label: 'Book my free audit', target: '#book' },
    secondaryCta: { label: 'Explore the other tools', target: '/#people' },
  },
}

export default caregiverRetention
