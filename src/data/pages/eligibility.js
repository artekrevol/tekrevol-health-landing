// =============================================================
// Full inner-page config: Eligibility / Re-auth tracking  (/eligibility)
// Pillar: Get paid faster
//
// Mirrors denialPrevention.js shape. compute() fns receive (inputs, priorOutputs).
//
// ⚠️ ASSUMPTIONS: every slider range, default, and multiplier below is an
// illustrative placeholder, NOT a verified benchmark. Each is tagged
// `// ASSUMPTION:` and listed in the consolidated audit at the end of the build.
// On-page copy is kept qualified ("estimate from your inputs"), never asserted
// as an industry stat.
// =============================================================

const eligibility = {
  meta: {
    title: 'AI Eligibility & Re-Auth Verification for Home Care | TekRevol',
    description:
      'Catch eligibility and wrong-payer issues at intake instead of after the denial. Estimate the revenue real-time verification protects for your agency.',
  },

  hero: {
    breadcrumb: ['Home', 'Get paid faster', 'Eligibility'],
    eyebrow: 'Revenue cycle · Eligibility & re-auth',
    h1: 'The wrong payer at intake is a denial you haven’t seen yet',
    sub: 'An expired authorization, a stale member ID, the wrong primary payer — caught at intake, it’s a 30-second fix. Caught after the claim denies, it’s weeks of rework or revenue written off. Real-time verification moves the catch to the front door.',
    primaryCta: { label: 'Estimate revenue protected', target: '#calculator' },
    secondaryCta: { label: 'Book a free audit', target: '#book' },
    // Capability framing — NOT external statistics (none were provided).
    stats: [
      { n: 'Real-time', accent: '', label: 'eligibility & payer checks' },
      { n: 'At intake', accent: '', label: 'caught before the claim ships' },
      { n: 'Est.', accent: '', label: 'revenue protected — your inputs' },
    ],
  },

  problem: {
    kicker: 'Where the money goes',
    h2: 'Eligibility errors don’t announce themselves — the payer does, weeks later',
    body: 'The most expensive eligibility mistakes are invisible at the moment they happen. The patient is admitted, care begins, and the claim goes out — only for the payer to reject it weeks later for a coverage gap, a wrong plan, or a lapsed authorization that was knowable on day one. By then the appeal window is closing and the episode may already be delivered. The fix isn’t working denials faster; it’s never creating them.',
    cards: [
      {
        title: 'The check that didn’t happen',
        body: 'A manual eligibility check at intake is easy to skip when the office is busy — and the cost of skipping it doesn’t show up until the remittance does.',
      },
      {
        title: 'Authorizations quietly expire',
        body: 'Re-auths lapse mid-episode. Visits keep happening, but the coverage behind them doesn’t — and every visit past the lapse is at risk.',
      },
      {
        title: 'Wrong payer, right care',
        body: 'Care delivered in good faith against the wrong primary payer still gets denied. The work was real; the reimbursement isn’t — unless the payer was verified up front.',
      },
    ],
  },

  howItWorks: {
    kicker: 'How eligibility verification works',
    h2: 'Verify coverage before the visit, not after the denial',
    steps: [
      {
        title: 'Check at intake',
        body: 'Every new admission runs a real-time eligibility and payer check at registration, so coverage is confirmed before the first visit is scheduled.',
      },
      {
        title: 'Watch the authorization clock',
        body: 'Active authorizations are tracked against the care plan, and the team is alerted before a re-auth lapses — not after a visit has already gone out uncovered.',
      },
      {
        title: 'Flag the mismatch early',
        body: 'When the payer, plan, or coverage doesn’t line up with the order, it surfaces at intake in plain language, so it’s corrected before it can become a denial.',
      },
    ],
  },

  calculator: {
    kicker: 'Run your numbers',
    h2: 'What does catching eligibility issues early protect?',
    sub: 'Move the sliders to match your agency. This is an estimate built from the numbers you enter — not an industry benchmark.',
    config: {
      inputs: [
        // ASSUMPTION: default 120 new admissions/month — placeholder, verify.
        { key: 'admissionsPerMonth', label: 'New admissions / month', min: 20, max: 600, step: 10, default: 120, format: 'integer' },
        // ASSUMPTION: default 10% of admissions carry an eligibility/payer issue caught late — placeholder, verify.
        { key: 'lateCatchRate', label: '% with eligibility issues caught late', min: 2, max: 30, step: 1, default: 10, format: 'percent' },
        // ASSUMPTION: default $5,000 average revenue per patient/episode — placeholder, verify.
        { key: 'avgRevenuePerPatient', label: 'Average revenue per patient', min: 1000, max: 15000, step: 500, default: 5000, format: 'currency' },
      ],
      outputs: [
        {
          key: 'issuesPerYear',
          label: 'Late-caught issues / yr',
          format: 'integer',
          compute: (i) => i.admissionsPerMonth * (i.lateCatchRate / 100) * 12,
        },
        {
          key: 'protectedMonthly',
          label: 'Revenue protected / month',
          format: 'currency',
          // ASSUMPTION: 0.70 = share of late-caught eligibility issues whose revenue
          // is recoverable when caught at intake instead of after denial. Verify.
          compute: (i) => i.admissionsPerMonth * (i.lateCatchRate / 100) * i.avgRevenuePerPatient * 0.7,
        },
        {
          key: 'protectedAnnual',
          label: 'Revenue protected / yr',
          format: 'currency',
          compute: (i, o) => o.protectedMonthly * 12,
        },
      ],
      assumptionsNote:
        'Estimate from your inputs, not an industry benchmark. Assumes ~70% of late-caught eligibility issues represent revenue recoverable when caught at intake rather than after a denial — a placeholder multiplier we calibrate to your real data during a free audit.',
    },
    cta: {
      headlineKey: 'protectedAnnual',
      headlineLabel: 'Estimated revenue protected / yr',
      heading: 'That’s your estimate. Here’s the next step.',
      body: 'A free 30-minute audit checks this against your actual intake volume and payer mix — and shows where verification protects the most revenue first.',
      button: 'Book my free audit',
    },
  },

  outcomes: {
    kicker: 'What this changes',
    h2: 'Fewer surprises on the remittance, more revenue kept',
    cards: [
      {
        big: 'At intake',
        unit: '',
        label: 'Where issues get caught',
        desc: 'Verification moves the catch to registration, where a fix takes seconds instead of an appeal.',
      },
      {
        big: 'Fewer',
        unit: '',
        label: 'Eligibility denials',
        desc: 'The most preventable denial category — wrong payer, lapsed auth — is addressed before the claim is ever built.',
      },
      {
        big: 'Est. $',
        unit: '',
        label: 'Revenue protected',
        desc: 'Based on the numbers you enter above — an estimate to size the opportunity, not a guarantee.',
      },
    ],
  },

  faq: {
    kicker: 'Before you book',
    h2: 'Questions about eligibility verification',
    items: [
      {
        q: 'Does this check eligibility in real time, or in a batch?',
        a: 'It’s built to verify at intake, in real time, so coverage is confirmed before the first visit — not discovered in a nightly batch after care has already started. The audit confirms what your payers and clearinghouse support.',
      },
      {
        q: 'Will it track re-authorizations across an episode?',
        a: 'Yes — active authorizations are tracked against the care plan and flagged before they lapse, so visits don’t go out against expired coverage. The audit maps this to how your authorizations actually flow.',
      },
      {
        q: 'Does it work with my EMR and clearinghouse?',
        a: 'In most cases, yes — we integrate with the common home care EMRs and clearinghouses. The free audit confirms exactly what connects before any work begins.',
      },
      {
        q: 'Where do the numbers in the calculator come from?',
        a: 'They come entirely from the values you enter. The multiplier behind “revenue protected” is a placeholder estimate, not an industry statistic — the audit replaces it with your real intake and denial data.',
      },
      {
        q: 'Does this replace my intake staff?',
        a: 'No — it removes the manual lookup and the easy-to-skip check, so intake staff spend their time on patients and exceptions instead of payer portals. The audit clarifies the fit for your team.',
      },
    ],
  },

  finalCta: {
    h2: 'Move the catch to the front door',
    body: 'Book a free workflow audit and see what real-time eligibility verification would protect — estimated from your real intake and payer data.',
    primaryCta: { label: 'Book my free audit', target: '#book' },
    secondaryCta: { label: 'Explore the other tools', target: '/#paid' },
  },
}

export default eligibility
