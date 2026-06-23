// =============================================================
// Full inner-page config: EVV compliance integrity  (/evv-compliance)
// Pillar: Get paid faster
//
// Mirrors denialPrevention.js shape. compute() fns receive (inputs, priorOutputs).
//
// ⚠️ ASSUMPTIONS: every slider range, default, and multiplier below is an
// illustrative placeholder, NOT a verified benchmark. Each is tagged
// `// ASSUMPTION:` and listed in the consolidated audit at the end of the build.
// On-page copy stays qualified ("estimate from your inputs").
// =============================================================

const evvCompliance = {
  meta: {
    title: 'AI EVV Compliance & Exception Prevention for Home Care | TekRevol',
    description:
      'Stop losing claims to EVV exceptions, denials, and clawbacks. Estimate the visit revenue clean EVV would protect for your agency.',
  },

  hero: {
    breadcrumb: ['Home', 'Get paid faster', 'EVV compliance'],
    eyebrow: 'Revenue cycle · EVV integrity',
    h1: 'An EVV exception is a visit you delivered and can’t bill',
    sub: 'A missed clock-in, a GPS mismatch, a manual edit that breaks the rule — each EVV exception is a real visit at risk of denial or clawback. At scale, a few percent of visits is real money. Catching exceptions before submission keeps the revenue you’ve already earned.',
    primaryCta: { label: 'Estimate revenue protected', target: '#calculator' },
    secondaryCta: { label: 'Book a free audit', target: '#book' },
    // Capability framing — NOT external statistics (none were provided).
    stats: [
      { n: 'Pre-bill', accent: '', label: 'exceptions caught before submission' },
      { n: 'Per-visit', accent: '', label: 'EVV checked against payer rules' },
      { n: 'Est.', accent: '', label: 'revenue protected — your inputs' },
    ],
  },

  problem: {
    kicker: 'Where the money goes',
    h2: 'EVV doesn’t deny the claim. It denies the visit behind it.',
    body: 'Electronic Visit Verification is a mandate, but the cost isn’t the mandate — it’s the exceptions. A caregiver forgets to clock in, the GPS reads off by a block, a time gets edited to fix a real-world hiccup, and the visit now violates an EVV rule. Submitted as-is, it gets denied or clawed back later. Multiply a few percent of exceptions across every visit and it’s a quiet, recurring leak.',
    cards: [
      {
        title: 'Exceptions hide until billing',
        body: 'A missed clock-in or location mismatch often isn’t noticed until the claim is built — or until a payer claws it back months later, when fixing it is hardest.',
      },
      {
        title: 'Manual edits break the rule',
        body: 'Well-intentioned corrections to fix a real-world hiccup can themselves trip an EVV requirement, turning a delivered visit into a non-compliant one.',
      },
      {
        title: 'Clawbacks come later and hurt more',
        body: 'Revenue that paid can be recouped on audit if the EVV record doesn’t hold up — so a visit can be billed, paid, and still lost.',
      },
    ],
  },

  howItWorks: {
    kicker: 'How EVV integrity works',
    h2: 'Catch the exception before the visit becomes a claim',
    steps: [
      {
        title: 'Validate every visit',
        body: 'Each visit’s EVV record — clock-in/out, location, time — is checked against payer and state rules as it’s captured, not weeks later at billing.',
      },
      {
        title: 'Flag the exception in plain language',
        body: 'When a visit would fail an EVV requirement, it’s surfaced immediately with what’s wrong and why, so it can be corrected while the details are still fresh and compliant.',
      },
      {
        title: 'Protect the record for audit',
        body: 'Clean, rule-checked EVV data with a clear trail means visits hold up on submission and on audit — so revenue that paid doesn’t get clawed back.',
      },
    ],
  },

  calculator: {
    kicker: 'Run your numbers',
    h2: 'What are EVV exceptions putting at risk?',
    sub: 'Move the sliders to match your agency. This is an estimate built from the numbers you enter — not an industry benchmark.',
    config: {
      inputs: [
        // ASSUMPTION: default 2,000 billable visits/month — placeholder, verify.
        { key: 'visitsPerMonth', label: 'Billable visits / month', min: 100, max: 10000, step: 100, default: 2000, format: 'integer' },
        // ASSUMPTION: default 8% EVV exception/rejection rate — placeholder, verify.
        { key: 'evvExceptionRate', label: 'EVV exception / rejection rate', min: 1, max: 20, step: 1, default: 8, format: 'percent' },
        // ASSUMPTION: default $150 average per-visit claim value — placeholder, verify.
        { key: 'avgClaimValue', label: 'Average claim value per visit', min: 50, max: 500, step: 10, default: 150, format: 'currency' },
      ],
      outputs: [
        {
          key: 'exceptionsPerMonth',
          label: 'EVV exceptions / month',
          format: 'integer',
          compute: (i) => i.visitsPerMonth * (i.evvExceptionRate / 100),
        },
        {
          key: 'protectedMonthly',
          label: 'Revenue protected / month',
          format: 'currency',
          // ASSUMPTION: 0.75 = share of EVV exceptions that are preventable and would
          // otherwise become denials/clawbacks. Placeholder multiplier — verify.
          compute: (i) => i.visitsPerMonth * (i.evvExceptionRate / 100) * 0.75 * i.avgClaimValue,
        },
        {
          key: 'protectedAnnual',
          label: 'Revenue protected / yr',
          format: 'currency',
          compute: (i, o) => o.protectedMonthly * 12,
        },
      ],
      assumptionsNote:
        'Estimate from your inputs, not an industry benchmark. Assumes ~75% of EVV exceptions are preventable and would otherwise become denials or clawbacks (placeholder multiplier). We calibrate this to your real exception and recoupment data during a free audit.',
    },
    cta: {
      headlineKey: 'protectedAnnual',
      headlineLabel: 'Estimated revenue protected / yr',
      heading: 'That’s your estimate. Here’s the next step.',
      body: 'A free 30-minute audit reviews your actual EVV exceptions, denials, and clawbacks — and shows where clean verification protects the most revenue first.',
      button: 'Book my free audit',
    },
  },

  outcomes: {
    kicker: 'What this changes',
    h2: 'Clean visits, fewer clawbacks, revenue that stays paid',
    cards: [
      {
        big: 'Pre-bill',
        unit: '',
        label: 'Where exceptions get caught',
        desc: 'Verification happens as the visit is captured, so problems are fixed before the claim is built — not after a clawback.',
      },
      {
        big: 'Fewer',
        unit: '',
        label: 'EVV denials & clawbacks',
        desc: 'The preventable exceptions — missed clock-ins, location mismatches — are addressed before they can cost a visit.',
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
    h2: 'Questions about EVV compliance',
    items: [
      {
        q: 'Does this replace my EVV vendor?',
        a: 'No — it works alongside the EVV system you already run, validating each visit’s record against payer and state rules so exceptions are caught before billing. The audit confirms how it fits your setup.',
      },
      {
        q: 'Which EVV models does it support — open, closed, state?',
        a: 'It’s designed to sit on top of the EVV and aggregator arrangement you already use. The free audit confirms exactly what connects for your state and payers before any work begins.',
      },
      {
        q: 'Can it help with exceptions we’ve already been dinged for?',
        a: 'It’s built to prevent future exceptions and protect the audit trail going forward. The audit can surface patterns in past exceptions so you stop repeating the ones that cost you.',
      },
      {
        q: 'Where do the numbers in the calculator come from?',
        a: 'Entirely from the values you enter. The “preventable” share is a placeholder estimate, not an industry statistic — the audit replaces it with your real exception and clawback data.',
      },
      {
        q: 'Is the EVV and visit data handled securely?',
        a: 'Yes — like everything we build, it’s HIPAA-aware with a BAA in place. The audit covers exactly how visit and location data are handled and retained.',
      },
    ],
  },

  finalCta: {
    h2: 'Keep the revenue you already earned',
    body: 'Book a free workflow audit and see what clean EVV would protect — estimated from your real visit volume and exception rate.',
    primaryCta: { label: 'Book my free audit', target: '#book' },
    secondaryCta: { label: 'Explore the other tools', target: '/#paid' },
  },
}

export default evvCompliance
