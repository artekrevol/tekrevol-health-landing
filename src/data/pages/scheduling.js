// =============================================================
// Full inner-page config: Scheduling / call-off cover  (/scheduling)
// Pillar: Keep your people
//
// Mirrors denialPrevention.js shape. compute() fns receive (inputs, priorOutputs).
//
// ⚠️ ASSUMPTIONS: every slider range, default, and multiplier below is an
// illustrative placeholder, NOT a verified benchmark. Each is tagged
// `// ASSUMPTION:` and listed in the consolidated audit at the end of the build.
// On-page copy stays qualified ("estimate from your inputs").
// =============================================================

const scheduling = {
  meta: {
    title: 'AI Visit Scheduling & Call-Off Coverage for Home Care | TekRevol',
    description:
      'Reclaim the hours your coordinators lose to manual scheduling and last-minute call-offs. Estimate the labor time and dollars automation gives back.',
  },

  hero: {
    breadcrumb: ['Home', 'Keep your people', 'Scheduling'],
    eyebrow: 'Operations · Scheduling & coverage',
    h1: 'Your coordinators are a calendar, a phone, and a prayer',
    sub: 'Building the weekly schedule, then rebuilding it every time someone calls off — that’s where coordinator hours disappear. Automating visit coordination hands those hours back, fills open shifts faster, and takes the 6 a.m. scramble off your team’s plate.',
    primaryCta: { label: 'Estimate hours reclaimed', target: '#calculator' },
    secondaryCta: { label: 'Book a free audit', target: '#book' },
    // Capability framing — NOT external statistics (none were provided).
    stats: [
      { n: 'Auto', accent: '', label: 'matching & coverage suggestions' },
      { n: 'Faster', accent: '', label: 'open & called-off shift fills' },
      { n: 'Est.', accent: '', label: 'hours reclaimed — your inputs' },
    ],
  },

  problem: {
    kicker: 'Where the hours go',
    h2: 'Scheduling isn’t a task. It’s a treadmill.',
    body: 'A coordinator builds a schedule that balances availability, skills, location, and client preference — and then a single call-off at 6 a.m. unravels it. The day becomes a phone tree: who’s free, who’s nearby, who’ll say yes. Multiply that across a roster and most of a coordinator’s week is spent not on people, but on the puzzle — and burned-out coordinators are turnover too.',
    cards: [
      {
        title: 'The build is the easy part',
        body: 'Standing up the weekly schedule takes hours. Keeping it intact through call-offs, cancellations, and changes takes the rest of the week.',
      },
      {
        title: 'The 6 a.m. scramble',
        body: 'A morning call-off means manually working down a list of who might cover. Every minute spent dialing is a visit at risk and a client left waiting.',
      },
      {
        title: 'Coordinator burnout is turnover',
        body: 'The people who run the calendar burn out too. When coordination is all firefighting, your back office churns — and that’s expensive to replace.',
      },
    ],
  },

  howItWorks: {
    kicker: 'How coordination automation works',
    h2: 'Let the system run the puzzle, keep your people on the people',
    steps: [
      {
        title: 'Match on the real constraints',
        body: 'The system builds and maintains schedules against availability, skills, location, and client preference — the same factors a coordinator weighs, at machine speed.',
      },
      {
        title: 'Cover call-offs automatically',
        body: 'When someone calls off, it instantly surfaces the best-fit available caregivers and reaches out, so coverage happens in minutes instead of a manual phone tree.',
      },
      {
        title: 'Keep coordinators on exceptions',
        body: 'Routine matching runs on its own; your coordinators step in only for the judgment calls — spending their time on caregivers and clients, not the calendar.',
      },
    ],
  },

  calculator: {
    kicker: 'Run your numbers',
    h2: 'What is manual scheduling costing in coordinator time?',
    sub: 'Move the sliders to match your agency. This is an estimate built from the numbers you enter — not an industry benchmark.',
    config: {
      inputs: [
        // ASSUMPTION: default 4 schedulers/coordinators — placeholder, verify.
        { key: 'coordinators', label: 'Schedulers / coordinators', min: 1, max: 50, step: 1, default: 4, format: 'integer' },
        // ASSUMPTION: default 20 hrs/week each on manual scheduling — placeholder, verify.
        { key: 'hoursPerWeek', label: 'Hours / week each on manual scheduling', min: 5, max: 40, step: 1, default: 20, format: 'integer' },
        // ASSUMPTION: default $35 loaded hourly cost — placeholder, verify.
        { key: 'hourlyCost', label: 'Loaded hourly cost', min: 20, max: 80, step: 5, default: 35, format: 'currency' },
      ],
      outputs: [
        {
          key: 'hoursReclaimedMonthly',
          label: 'Hours reclaimed / month',
          format: 'integer',
          // ASSUMPTION: 0.50 = share of manual scheduling time automation reclaims.
          // ASSUMPTION: 4.33 = average weeks per month (52/12), a modeling constant.
          compute: (i) => i.coordinators * i.hoursPerWeek * 0.5 * 4.33,
        },
        {
          key: 'dollarsReclaimedMonthly',
          label: 'Labor cost reclaimed / month',
          format: 'currency',
          compute: (i, o) => o.hoursReclaimedMonthly * i.hourlyCost,
        },
        {
          key: 'dollarsReclaimedAnnual',
          label: 'Labor cost reclaimed / yr',
          format: 'currency',
          compute: (i, o) => o.dollarsReclaimedMonthly * 12,
        },
      ],
      assumptionsNote:
        'Estimate from your inputs, not an industry benchmark. Assumes automation reclaims ~50% of the time now spent on manual scheduling (placeholder multiplier) across ~4.33 weeks/month. We calibrate the reclaim rate to your real workflows during a free audit.',
    },
    cta: {
      headlineKey: 'dollarsReclaimedAnnual',
      headlineLabel: 'Estimated labor cost reclaimed / yr',
      heading: 'That’s your estimate. Here’s the next step.',
      body: 'A free 30-minute audit measures how your coordinators actually spend their week — and shows where automating coordination gives back the most time first.',
      button: 'Book my free audit',
    },
  },

  outcomes: {
    kicker: 'What this changes',
    h2: 'Hours back for coordinators, faster coverage for clients',
    cards: [
      {
        big: 'Hours',
        unit: 'back',
        label: 'Coordinator time reclaimed',
        desc: 'The week stops being a phone tree, so coordinators spend their time on caregivers and clients instead of the calendar.',
      },
      {
        big: 'Faster',
        unit: '',
        label: 'Call-off coverage',
        desc: 'Open and called-off shifts get matched and filled in minutes, not after a manual scramble.',
      },
      {
        big: 'Est. $',
        unit: '',
        label: 'Labor cost reclaimed',
        desc: 'Based on the numbers you enter above — an estimate to size the opportunity, not a guarantee.',
      },
    ],
  },

  faq: {
    kicker: 'Before you book',
    h2: 'Questions about scheduling automation',
    items: [
      {
        q: 'Does it replace my coordinators?',
        a: 'No — it takes the repetitive matching and call-off chase off their plate so they focus on the judgment calls and the relationships. The audit clarifies how the team’s role shifts.',
      },
      {
        q: 'What does it consider when matching?',
        a: 'Availability, skills, location, and client preference — the same constraints a coordinator weighs by hand, evaluated instantly. The audit maps this to your real scheduling rules.',
      },
      {
        q: 'Does it work with my scheduling and EVV system?',
        a: 'In most cases, yes — it sits on top of the scheduling and EVV tools you already run. The free audit confirms exactly what connects before any work begins.',
      },
      {
        q: 'How does it handle a 6 a.m. call-off?',
        a: 'It surfaces the best-fit available caregivers immediately and reaches out, so coverage is arranged in minutes rather than a manual phone tree. You set the rules for who it contacts and how.',
      },
      {
        q: 'Where do the numbers in the calculator come from?',
        a: 'Entirely from the values you enter. The reclaim rate is a placeholder estimate, not an industry statistic — the audit replaces it with a measurement of how your coordinators actually spend their time.',
      },
    ],
  },

  finalCta: {
    h2: 'Take the calendar off your coordinators’ backs',
    body: 'Book a free workflow audit and see what automating coordination would give back — estimated from your real team and scheduling load.',
    primaryCta: { label: 'Book my free audit', target: '#book' },
    secondaryCta: { label: 'Explore the other tools', target: '/#people' },
  },
}

export default scheduling
