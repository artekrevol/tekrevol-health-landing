// =============================================================
// Full inner-page config: Denial Prevention / RCM  (/denial-prevention)
// Pillar: Get paid faster · Product tie-in: ClaimShield, productized
//
// Same data-driven shape used by the home page. `compute` fields are real
// functions (this is a .js module, not JSON) receiving (inputs, priorOutputs).
// Editable here without touching JSX.
// =============================================================

const denialPrevention = {
  meta: {
    title: 'AI Denial Prevention for Home Care Agencies | TekRevol',
    description:
      'Stop losing revenue to claim denials you never rework. AI-powered pre-submission scrubbing and denial-pattern learning for home care. Calculate what your denials are costing you.',
  },

  hero: {
    breadcrumb: ['Home', 'Get paid faster', 'Denial prevention'],
    eyebrow: 'Revenue cycle · Powered by ClaimShield',
    h1: 'The claims you’ll never rework are bleeding you dry',
    sub: 'More than one in nine claims gets denied on first submission — and most agencies don’t have the staff to chase them down. Every denial that ages out is a full episode of care you delivered for free. ClaimShield catches the error before the claim ever ships.',
    primaryCta: { label: 'Calculate my denial losses', target: '#calculator' },
    secondaryCta: { label: 'Book a free audit', target: '#book' },
    stats: [
      { n: '11.6', accent: '%', label: 'denied on first pass' },
      { n: '65', accent: '%', label: 'of denials never reworked' },
      { n: 'Up to 42', accent: '%', label: 'denial reduction with AI' },
    ],
  },

  problem: {
    kicker: 'Where the money goes',
    h2: 'A denial isn’t a delay. It’s a write-off.',
    body: 'Here’s the part that quietly kills home care margins: when a claim gets denied, fixing it means a coordinator pulling the chart, finding the gap, correcting it, and resubmitting — within a shrinking appeal window. Most agencies simply don’t have the hours. So the claim ages out, and revenue you already earned, for care you already delivered, gets written off. The denials you never touch cost more than the ones you fight.',
    cards: [
      {
        title: 'It starts at the front door',
        body: 'A quarter of denials trace back to intake errors — wrong member ID, an outdated policy number, a missed eligibility recheck. The mistake happens at registration; you don’t find out until the payer rejects the claim weeks later.',
      },
      {
        title: 'Your team can’t keep up',
        body: 'Reworking a denial takes real time per claim, and they arrive faster than anyone can chase them. The backlog grows, the appeal windows close, and the write-offs pile up silently in AR.',
      },
      {
        title: 'The same errors keep shipping',
        body: 'Without a system learning from each rejection, the gap that got one claim denied gets the next one denied too. You’re paying for the same mistake over and over.',
      },
    ],
  },

  howItWorks: {
    kicker: 'How ClaimShield works',
    h2: 'Catch the denial before the claim ships',
    steps: [
      {
        title: 'Scrub before submission',
        body: 'Every claim runs against payer-specific rules before it leaves your system — checking for the missing signature, wrong member ID, eligibility gap, or coding mismatch that triggers a denial.',
      },
      {
        title: 'Flag the fix in plain language',
        body: 'When something would get rejected, ClaimShield tells you exactly what and why — so the correction happens in seconds, before submission, instead of weeks later in an appeal.',
      },
      {
        title: 'Learn from every payer',
        body: 'ClaimShield studies each payer’s denial patterns and feeds them back into the front-end checks, so the same mistake never ships twice. Your clean-claim rate climbs the longer it runs.',
      },
    ],
  },

  calculator: {
    kicker: 'Run your numbers',
    h2: 'What are your denials actually costing you?',
    sub: 'Move the sliders to match your agency. This is built on the denials most agencies never rework — so it’s recovered revenue, not just faster cash.',
    config: {
      inputs: [
        { key: 'claimsPerMonth', label: 'Claims submitted / month', min: 50, max: 2000, step: 50, default: 400, format: 'integer' },
        { key: 'avgClaimValue', label: 'Average claim value', min: 500, max: 6000, step: 250, default: 2500, format: 'currency' },
        { key: 'denialRate', label: 'Current denial rate', min: 5, max: 25, step: 1, default: 12, format: 'percent' },
        { key: 'denialReduction', label: 'Denial reduction with AI', min: 20, max: 45, step: 5, default: 40, format: 'percent' },
      ],
      outputs: [
        {
          key: 'claimsRescued',
          label: 'Claims rescued / yr',
          format: 'integer',
          compute: (i) => i.claimsPerMonth * 12 * (i.denialRate / 100) * (i.denialReduction / 100),
        },
        {
          key: 'revenueRecovered',
          label: 'Revenue recovered / yr',
          format: 'currency',
          compute: (i, o) => o.claimsRescued * i.avgClaimValue * 0.65,
        },
        {
          key: 'denialRateAfter',
          label: 'Denial rate after',
          format: 'percent',
          compute: (i) => i.denialRate * (1 - i.denialReduction / 100),
        },
      ],
      assumptionsNote:
        'Assumes 65% of denials are never reworked (HFMA/Kodiak industry data), so prevented denials are recovered revenue, not just faster cash. Reduction range reflects AI-supported eligibility and scrubbing results reported across the industry; your audit produces your number.',
    },
    cta: {
      headlineKey: 'revenueRecovered',
      headlineLabel: 'Estimated revenue recovered / yr',
      heading: 'That’s your number. Here’s the next step.',
      body: 'A free 30-minute audit maps your actual denial reasons against your real claims data — and shows you exactly which ones ClaimShield prevents first.',
      button: 'Book my free audit',
    },
  },

  outcomes: {
    kicker: 'What this changes',
    h2: 'Fewer denials, more of the revenue you already earned',
    cards: [
      {
        big: 'Up to 42',
        unit: '%',
        label: 'Fewer denials',
        desc: 'Real-time eligibility verification and pre-submission scrubbing target the most preventable category: the data error at registration.',
      },
      {
        big: '65%',
        unit: '→ recovered',
        label: 'Revenue that was written off',
        desc: 'Because most denials never get reworked, every one prevented is net-new revenue, not just cash that arrives sooner.',
      },
      {
        big: '>90',
        unit: '%',
        label: 'Clean-claim rate',
        desc: 'The benchmark ClaimShield drives toward, so the majority of claims pay on first submission.',
      },
    ],
  },

  faq: {
    kicker: 'Before you book',
    h2: 'Questions about denial prevention',
    items: [
      {
        q: 'Does this replace my billing company?',
        a: 'Not necessarily. ClaimShield works alongside your existing billing workflow, scrubbing claims before they’re submitted so your biller spends less time on rework and appeals. Some agencies use it to make their current team far more effective; others consolidate. The audit clarifies what fits.',
      },
      {
        q: 'Will it work with my EMR and clearinghouse?',
        a: 'In most cases, yes — we integrate with the common home care EMRs and clearinghouses. The free audit confirms exactly what connects before any work begins.',
      },
      {
        q: 'How fast do we see fewer denials?',
        a: 'Pre-submission scrubbing starts catching errors immediately. The payer-pattern learning compounds over the first few months, so your clean-claim rate keeps climbing the longer it runs.',
      },
      {
        q: 'What about the denials we’ve already written off?',
        a: 'ClaimShield is built to prevent future denials, not chase historical ones. The audit can surface patterns in your past denials, though, so you stop repeating the mistakes that caused them.',
      },
    ],
  },

  finalCta: {
    h2: 'Stop delivering care for free',
    body: 'Book a free workflow audit and see exactly which denials ClaimShield prevents — and what that’s worth to your agency.',
    primaryCta: { label: 'Book my free audit', target: '#book' },
    secondaryCta: { label: 'Explore the other tools', target: '/#paid' },
  },
}

export default denialPrevention
