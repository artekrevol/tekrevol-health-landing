// =============================================================
// Full inner-page config: Referral intake / speed  (/referral-intake)
// Pillar: Fill the pipeline
//
// Mirrors denialPrevention.js shape. compute() fns receive (inputs, priorOutputs).
//
// ⚠️ ASSUMPTIONS: every slider range, default, and multiplier below is an
// illustrative placeholder, NOT a verified benchmark. Each is tagged
// `// ASSUMPTION:` and listed in the consolidated audit at the end of the build.
// On-page copy stays qualified ("estimate from your inputs").
// =============================================================

const referralIntake = {
  meta: {
    title: 'AI Referral Intake & Response Speed for Home Care | TekRevol',
    description:
      'Win the referrals you’re losing to slow response. Estimate the revenue faster, always-on intake would recover for your agency.',
  },

  hero: {
    breadcrumb: ['Home', 'Fill the pipeline', 'Referral intake'],
    eyebrow: 'Growth · Referral intake & speed',
    h1: 'The referral goes to whoever answers first',
    sub: 'Discharge planners send the same referral to several agencies and place the patient with the one that responds. If your intake waits for business hours or a callback, you lose patients you never knew you were competing for. Always-on intake answers in minutes — every time.',
    primaryCta: { label: 'Estimate revenue recovered', target: '#calculator' },
    secondaryCta: { label: 'Book a free audit', target: '#book' },
    // Capability framing — NOT external statistics (none were provided).
    stats: [
      { n: 'Minutes', accent: '', label: 'response, not next business day' },
      { n: '24/7', accent: '', label: 'always-on intake coverage' },
      { n: 'Est.', accent: '', label: 'revenue recovered — your inputs' },
    ],
  },

  problem: {
    kicker: 'Where the pipeline leaks',
    h2: 'You’re not losing referrals on quality. You’re losing them on speed.',
    body: 'A referral is rarely exclusive. The discharge planner needs the patient placed today, so they send it to whoever is most likely to say yes fast. The agency that responds in minutes wins; the one that responds tomorrow is documenting why it lost. Most slow responses aren’t a staffing failure — they’re a coverage gap: nights, weekends, lunch, the hour everyone’s on a visit.',
    cards: [
      {
        title: 'After-hours is a dead zone',
        body: 'Referrals don’t keep office hours. The ones that arrive at night or on a weekend often sit until morning — by which point the patient is placed elsewhere.',
      },
      {
        title: 'The callback that closes the door',
        body: '“We’ll call you back” is where referrals go to die. Every hour of delay is a chance for a faster agency to say yes first.',
      },
      {
        title: 'No system, no follow-up',
        body: 'When intake is manual, referrals slip between inboxes and voicemails. The ones that don’t get an immediate owner quietly leak out of the pipeline.',
      },
    ],
  },

  howItWorks: {
    kicker: 'How fast intake works',
    h2: 'Answer every referral in minutes, around the clock',
    steps: [
      {
        title: 'Capture instantly',
        body: 'Referrals from any channel — fax, portal, phone, email — are captured and structured the moment they arrive, day or night, with no inbox to monitor.',
      },
      {
        title: 'Respond and qualify',
        body: 'The referral source gets an immediate, professional acknowledgment, and the referral is screened against your acceptance criteria so the right ones move forward fast.',
      },
      {
        title: 'Route to the right owner',
        body: 'Qualified referrals are routed to the right coordinator with everything they need to act — so the human touch happens on closing, not on data entry.',
      },
    ],
  },

  calculator: {
    kicker: 'Run your numbers',
    h2: 'What are slow-response referrals costing you?',
    sub: 'Move the sliders to match your agency. This is an estimate built from the numbers you enter — not an industry benchmark.',
    config: {
      inputs: [
        // ASSUMPTION: default 80 referrals received/month — placeholder, verify.
        { key: 'referralsPerMonth', label: 'Referrals received / month', min: 10, max: 500, step: 10, default: 80, format: 'integer' },
        // ASSUMPTION: default 25% of referrals lost to slow response — placeholder, verify.
        { key: 'slowLossRate', label: '% lost to slow response', min: 5, max: 50, step: 1, default: 25, format: 'percent' },
        // ASSUMPTION: default $8,000 average patient lifetime value — placeholder, verify.
        { key: 'avgLTV', label: 'Average patient lifetime value', min: 2000, max: 30000, step: 1000, default: 8000, format: 'currency' },
      ],
      outputs: [
        {
          key: 'referralsLostPerYear',
          label: 'Referrals lost / yr',
          format: 'integer',
          compute: (i) => i.referralsPerMonth * (i.slowLossRate / 100) * 12,
        },
        {
          key: 'referralsRecoveredPerYear',
          label: 'Referrals recoverable / yr',
          format: 'integer',
          // ASSUMPTION: 0.60 = share of slow-lost referrals winnable with minutes-fast,
          // 24/7 intake. Placeholder multiplier — verify against your real data.
          compute: (i, o) => o.referralsLostPerYear * 0.6,
        },
        {
          key: 'revenueRecoveredAnnual',
          label: 'Revenue recovered / yr',
          format: 'currency',
          compute: (i, o) => o.referralsRecoveredPerYear * i.avgLTV,
        },
      ],
      assumptionsNote:
        'Estimate from your inputs, not an industry benchmark. Assumes ~60% of referrals currently lost to slow response are winnable with minutes-fast, always-on intake — a placeholder multiplier we calibrate to your real referral data during a free audit.',
    },
    cta: {
      headlineKey: 'revenueRecoveredAnnual',
      headlineLabel: 'Estimated revenue recovered / yr',
      heading: 'That’s your estimate. Here’s the next step.',
      body: 'A free 30-minute audit looks at your real referral volume, sources, and response times — and shows where faster intake wins the most patients first.',
      button: 'Book my free audit',
    },
  },

  outcomes: {
    kicker: 'What this changes',
    h2: 'Answer first, win more of the pipeline you already have',
    cards: [
      {
        big: 'Faster',
        unit: '',
        label: 'Response time',
        desc: 'Referrals get an immediate acknowledgment instead of a next-day callback — the difference between winning and documenting the loss.',
      },
      {
        big: 'More',
        unit: '',
        label: 'Referrals converted',
        desc: 'The patients currently leaking from after-hours and slow follow-up become ones you actually place.',
      },
      {
        big: 'Est. $',
        unit: '',
        label: 'Revenue recovered',
        desc: 'Based on the numbers you enter above — an estimate to size the opportunity, not a guarantee.',
      },
    ],
  },

  faq: {
    kicker: 'Before you book',
    h2: 'Questions about referral intake',
    items: [
      {
        q: 'What referral channels can it handle?',
        a: 'It’s built to capture referrals from the channels you already receive them on — fax, referral portals, phone, and email — and structure them automatically. The audit confirms which of your sources connect.',
      },
      {
        q: 'Does AI talk to my referral sources directly?',
        a: 'It handles instant capture, acknowledgment, and qualification so nothing waits for business hours; your coordinators stay in the loop for the relationship and the close. You decide where the human hand-off happens.',
      },
      {
        q: 'How fast is “fast”?',
        a: 'The goal is an immediate, around-the-clock acknowledgment rather than a callback later — because referral sources tend to place with whoever responds first. The audit measures your current response times as the baseline.',
      },
      {
        q: 'Where do the numbers in the calculator come from?',
        a: 'Entirely from the values you enter. The “winnable” share is a placeholder estimate, not an industry statistic — the audit replaces it with your real referral and conversion data.',
      },
      {
        q: 'Will it work with my EMR or CRM?',
        a: 'In most cases, yes — qualified referrals route into the systems your team already works in. The free audit confirms exactly what connects before any work begins.',
      },
    ],
  },

  finalCta: {
    h2: 'Stop losing patients to a faster phone',
    body: 'Book a free workflow audit and see what always-on intake would recover — estimated from your real referral volume and response times.',
    primaryCta: { label: 'Book my free audit', target: '#book' },
    secondaryCta: { label: 'Explore the other tools', target: '/#pipeline' },
  },
}

export default referralIntake
