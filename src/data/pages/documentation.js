// =============================================================
// Full inner-page config: Documentation / OASIS Scribe  (/documentation)
// Pillar: Get paid faster · Tie-in: CareOS voice-to-OASIS
// Follows the same shape as denialPrevention.js. `compute` fields are real
// functions receiving (inputs, priorOutputs).
// =============================================================

const documentation = {
  meta: {
    title: 'AI Clinical Documentation & OASIS Scribe for Home Health | TekRevol',
    description:
      'Cut charting time from 45 minutes to 5 per visit. Ambient AI documentation that drafts visit notes, OASIS-E items, and ICD-10 suggestions for home health clinicians. Calculate the hours your team gets back.',
  },

  hero: {
    breadcrumb: ['Home', 'Get paid faster', 'Documentation'],
    eyebrow: 'Clinical documentation · Powered by CareOS',
    h1: 'Give your nurses their evenings back',
    sub: 'Home health clinicians spend 30 to 45 minutes charting every visit — and many finish two to three hours of documentation after dinner, on their own time. Ambient AI listens during the visit and drafts the note, the OASIS items, and the coding, so your best people stop doing data entry at midnight.',
    primaryCta: { label: 'Calculate the hours my team gets back', target: '#calculator' },
    secondaryCta: { label: 'Book a free audit', target: '#book' },
    stats: [
      { n: '45 min', accent: '', label: 'charting per visit today' },
      { n: '2–3 hrs', accent: '', label: 'nightly after-hours charting' },
      { n: '5 min', accent: '', label: 'with ambient AI' },
    ],
  },

  problem: {
    kicker: 'Where the hours go',
    h2: 'Your best clinicians are doing data entry on their own time',
    body: "Documentation is the tax on every home health visit. The nurse finishes the care, then spends nearly as long capturing it — and because the day is already full, that work spills into the evening. It's the quiet driver behind clinician burnout and turnover: not the patients, the paperwork. Every hour a nurse spends fighting an EHR after hours is an hour that pushes them toward quitting, and a visit they couldn't take during the day.",
    cards: [
      {
        title: "The day doesn't have room for it",
        body: 'Charting 30 to 45 minutes per visit means a full caseload can’t be documented inside working hours. So it gets done at night, unpaid, on a laptop at the kitchen table.',
      },
      {
        title: 'OASIS makes it worse',
        body: 'OASIS-E assessments are long, rule-bound, and unforgiving. Getting them complete and accurate by hand is slow, and an error doesn’t just cost time — it can hold the whole claim.',
      },
      {
        title: 'Burnout is a turnover cost',
        body: 'When documentation eats personal time, good clinicians leave. And in home health, every clinician who walks out is a recruiting bill and a caseload you can’t cover.',
      },
    ],
  },

  howItWorks: {
    kicker: 'How CareOS documentation works',
    h2: 'Capture the visit while it happens',
    steps: [
      {
        title: 'Listen ambiently',
        body: 'During the visit, CareOS captures the encounter in the background. No typing, no tablet between the nurse and the patient.',
      },
      {
        title: 'Draft the whole record',
        body: 'It generates the visit note, the OASIS-E items, and ICD-10 suggestions — structured and EHR-ready, not a raw transcript.',
      },
      {
        title: 'Review and sign in minutes',
        body: 'The clinician checks the draft, adjusts what’s needed, and signs. Minutes instead of the evening.',
      },
    ],
  },

  calculator: {
    kicker: 'Run your numbers',
    h2: 'What is charting actually costing your team?',
    sub: 'Move the sliders to match your agency. This measures the hours ambient documentation pulls out of clinicians’ evenings — and the billable capacity those hours become.',
    config: {
      inputs: [
        { key: 'clinicians', label: 'Clinicians', min: 5, max: 200, step: 1, default: 40, format: 'integer' },
        { key: 'visitsPerDay', label: 'Visits per clinician / day', min: 3, max: 10, step: 1, default: 6, format: 'integer' },
        { key: 'chartingMin', label: 'Charting min / visit today', min: 15, max: 45, step: 1, default: 35, format: 'integer' },
        { key: 'hourlyRate', label: 'Fully-loaded cost / hour', min: 35, max: 90, step: 5, default: 55, format: 'currency' },
      ],
      outputs: [
        {
          key: 'hoursSaved',
          label: 'Clinician hours saved / yr',
          format: 'integer',
          compute: (i) => (i.clinicians * i.visitsPerDay * (i.chartingMin * 0.85) * 250) / 60,
        },
        {
          key: 'laborValue',
          label: 'Labor value recovered / yr',
          format: 'currency',
          compute: (i, o) => o.hoursSaved * i.hourlyRate,
        },
        {
          key: 'extraVisits',
          label: 'Added visit capacity / yr',
          format: 'integer',
          compute: (i, o) => o.hoursSaved / 0.75,
        },
      ],
      assumptionsNote:
        'Assumes AI cuts charting time ~85% (industry-reported 45→5 min) across 250 working days a year. Added visit capacity = recovered hours ÷ average visit length — the additional billable visits those hours could cover. Your audit produces your number.',
    },
    cta: {
      headlineKey: 'laborValue',
      headlineLabel: 'Estimated labor value recovered / yr',
      heading: 'That’s the time on the table. Here’s the next step.',
      body: 'A free 30-minute audit measures your actual charting load against your real caseload — and shows you the hours and dollars ambient documentation gives back.',
      button: 'Book my free audit',
    },
  },

  outcomes: {
    kicker: 'What this changes',
    h2: 'Hours back per clinician, and the capacity to grow',
    cards: [
      {
        big: '45 → 5',
        unit: 'min',
        label: 'Charting per visit',
        desc: 'Documentation drops to about five minutes a visit, pulling the work out of clinicians’ evenings entirely.',
      },
      {
        big: '2–3',
        unit: 'more',
        label: 'Visits per day',
        desc: 'The hours recovered convert directly into billable capacity without adding a single hire.',
      },
      {
        big: 'Lower',
        unit: '',
        label: 'Clinician turnover',
        desc: 'Take away the after-hours charting tax and you take away one of the biggest reasons good clinicians quit.',
      },
    ],
  },

  faq: {
    kicker: 'Before you book',
    h2: 'Questions about clinical documentation',
    items: [
      {
        q: 'Does it work in the home, without reliable internet?',
        a: 'CareOS is built for field conditions; capture works on-device and syncs when a connection is available, so a weak signal in a patient’s home doesn’t cost the visit note.',
      },
      {
        q: 'Is the OASIS output accurate enough to trust?',
        a: 'The clinician always reviews and signs. CareOS drafts the OASIS-E items and coding to get them 90% of the way there; the nurse’s judgment stays in the loop on every record.',
      },
      {
        q: 'Will it integrate with my EHR?',
        a: 'In most cases, yes — we integrate with the common home health EHRs so the finished note lands where it belongs. The free audit confirms the connection before any work begins.',
      },
      {
        q: 'Is patient audio stored? Is it HIPAA compliant?',
        a: 'Yes, HIPAA-aware by design, with a BAA in place. The audit covers exactly how audio and PHI are handled and retained.',
      },
    ],
  },

  finalCta: {
    h2: 'Your nurses didn’t train for data entry',
    body: 'Book a free workflow audit and see what ambient documentation gives back — in clinician hours, and in the visits those hours let you take.',
    primaryCta: { label: 'Book my free audit', target: '#book' },
    secondaryCta: { label: 'Explore the other tools', target: '/#paid' },
  },
}

export default documentation
