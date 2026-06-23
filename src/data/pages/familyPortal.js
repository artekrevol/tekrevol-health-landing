// =============================================================
// Full inner-page config: Family communication portal  (/family-portal)
// Pillar framing (per brief): Keep your people / engagement → finalCta /#people
//   NOTE: the home pillar grid currently lists this link under "Fill the
//   pipeline". Flagged in the build report — confirm intended placement.
//
// This page has NO ROI calculator. Instead it uses a self-assessment
// (rendered by FullInnerPage when `assessment` is present and `calculator`
// is absent). Hero primaryCta targets the assessment section id (#assessment).
//
// ⚠️ ASSUMPTIONS: the tier thresholds below are illustrative placeholders, not
// validated cut-offs. Tagged `// ASSUMPTION:` and listed in the consolidated audit.
// =============================================================

const familyPortal = {
  meta: {
    title: 'Family Communication Portal for Home Care Agencies | TekRevol',
    description:
      'Keep families informed, involved, and loyal — proactive updates, care-plan visibility, and secure messaging. Score your family-engagement readiness.',
  },

  hero: {
    breadcrumb: ['Home', 'Keep your people', 'Family portal'],
    eyebrow: 'Engagement · Family communication',
    h1: 'Families don’t leave over care. They leave over silence.',
    sub: 'When a family has to call to find out how a visit went, trust erodes one unanswered question at a time. Proactive updates, care-plan visibility, and secure messaging turn anxious families into loyal advocates — the ones who stay longer and send referrals. Score where you stand today.',
    primaryCta: { label: 'Score my family engagement', target: '#assessment' },
    secondaryCta: { label: 'Book a free audit', target: '#book' },
    // Capability framing — NOT external statistics (none were provided).
    stats: [
      { n: 'Proactive', accent: '', label: 'updates, not callbacks' },
      { n: 'Secure', accent: '', label: 'messaging with the care team' },
      { n: 'Score', accent: '', label: 'your engagement — 2 minutes' },
    ],
  },

  problem: {
    kicker: 'Where loyalty leaks',
    h2: 'The family is your quietest churn risk and your best referral source',
    body: 'The decision-maker for home care is usually a family member, often miles away and worried. They can’t see the visits, so silence reads as neglect — and a family that feels in the dark is a family quietly shopping for an alternative and staying quiet about referrals. The same channel that reassures them is the one that earns the review and the next client. Most agencies leave it to reactive phone tag.',
    cards: [
      {
        title: 'No news feels like bad news',
        body: 'When updates only happen if the family calls, every quiet day chips at trust — and the family starts wondering what they’re not being told.',
      },
      {
        title: 'The care plan is a black box',
        body: 'Families rarely have a clear view of the plan, the schedule, or who’s coming. Without visibility, confidence drops and second-guessing rises.',
      },
      {
        title: 'Happy families stay silent',
        body: 'Satisfied families would refer and review — but only if you ask, at the right moment. With no system for it, your best growth channel goes untapped.',
      },
    ],
  },

  howItWorks: {
    kicker: 'How the family portal works',
    h2: 'Keep families informed before they have to ask',
    steps: [
      {
        title: 'Update proactively',
        body: 'Families get an automatic, appropriate update after visits and when things change — so they hear it from you first, instead of calling to find out.',
      },
      {
        title: 'Open up the care plan',
        body: 'A secure portal gives families on-demand visibility into the care plan, schedule, and who’s providing care — turning anxiety into confidence.',
      },
      {
        title: 'Ask at the right moment',
        body: 'Satisfaction check-ins and referral/review asks are built into the rhythm, so happy families become advocates instead of staying quiet.',
      },
    ],
  },

  // NOTE: assessment instead of calculator. FullInnerPage renders <SelfAssessment/>
  // when `assessment` exists. Scored 0/1/2 per question; tiers are % thresholds.
  assessment: {
    kicker: 'Score your engagement',
    h2: 'How family-ready is your communication today?',
    sub: 'Answer six quick questions. This is a directional self-assessment from your own answers — not an industry benchmark.',
    questions: [
      { key: 'proactiveUpdates', label: 'Families get an automatic update after visits, without having to call.' },
      { key: 'carePlanVisibility', label: 'Families can see the current care plan and schedule on demand.' },
      { key: 'secureMessaging', label: 'Families can message the care team securely between visits.' },
      { key: 'changeAlerts', label: 'When something changes, the family hears it from you before they ask.' },
      { key: 'satisfactionFollowup', label: 'You collect satisfaction feedback on a regular cadence, not just at discharge.' },
      { key: 'referralAsks', label: 'You systematically ask satisfied families for reviews and referrals.' },
    ],
    // ASSUMPTION: tier cut-offs (75% / 40%) are illustrative placeholders for a
    // 0–100% engagement-readiness score — not validated thresholds. Verify.
    tiers: [
      {
        min: 75, // ASSUMPTION: "Strong" at >=75%
        label: 'Strong',
        tone: 'good',
        blurb: 'Families are informed and involved. The opportunity now is to systematize the referral and review asks so loyalty compounds into growth.',
      },
      {
        min: 40, // ASSUMPTION: "Gaps" at 40–74%
        label: 'Gaps',
        tone: 'warn',
        blurb: 'The basics are partly in place, but inconsistency leaves trust — and referrals — on the table. A few proactive habits would close most of the gap.',
      },
      {
        min: 0, // ASSUMPTION: "At risk" below 40%
        label: 'At risk',
        tone: 'bad',
        blurb: 'Communication is mostly reactive today, which quietly drives churn and leaves your best referral source untapped. This is high-leverage to fix.',
      },
    ],
    cta: {
      headlineLabel: 'Your engagement readiness',
      heading: 'That’s where you stand. Here’s the next step.',
      body: 'A free 30-minute audit looks at how you communicate with families today and shows the highest-leverage moves to turn engagement into retention and referrals.',
      button: 'Book my free audit',
    },
  },

  outcomes: {
    kicker: 'What this changes',
    h2: 'Informed families stay longer and send the next client',
    cards: [
      {
        big: 'Proactive',
        unit: '',
        label: 'Communication',
        desc: 'Families hear from you first, so silence stops reading as neglect and trust stops eroding between visits.',
      },
      {
        big: 'More',
        unit: '',
        label: 'Reviews & referrals',
        desc: 'Asking happy families at the right moment turns your quietest advocates into a real growth channel.',
      },
      {
        big: 'Lower',
        unit: '',
        label: 'Family-driven churn',
        desc: 'Confidence and visibility reduce the second-guessing that leads families to quietly shop for an alternative.',
      },
    ],
  },

  faq: {
    kicker: 'Before you book',
    h2: 'Questions about family engagement',
    items: [
      {
        q: 'Is the family portal secure and HIPAA compliant?',
        a: 'Yes — like everything we build, it’s HIPAA-aware with role-based access and a BAA in place, so families see what they should and nothing they shouldn’t. The audit covers exactly how access and PHI are handled.',
      },
      {
        q: 'Will this add work for my caregivers and office?',
        a: 'The intent is the opposite — proactive updates and visibility are automated so families get informed without your team fielding constant calls. The audit clarifies the workflow fit for your staff.',
      },
      {
        q: 'How do families actually access it?',
        a: 'Through a secure portal and messaging designed for non-technical family members, including those out of town. The audit confirms the channels that fit your families.',
      },
      {
        q: 'How is the engagement score calculated?',
        a: 'Purely from your six answers above — each rated on a simple scale and summed into a 0–100% readiness score. The tier thresholds are directional placeholders, not validated benchmarks; the audit replaces them with a real assessment.',
      },
      {
        q: 'Does it integrate with my EMR?',
        a: 'In most cases, yes — updates and care-plan visibility draw from the systems you already run. The free audit confirms exactly what connects before any work begins.',
      },
    ],
  },

  finalCta: {
    h2: 'Turn anxious families into loyal advocates',
    body: 'Book a free workflow audit and see where better family communication would lift retention and referrals — starting from where you stand today.',
    primaryCta: { label: 'Book my free audit', target: '#book' },
    secondaryCta: { label: 'Explore the other tools', target: '/#people' },
  },
}

export default familyPortal
