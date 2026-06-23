// =============================================================
// Single source of truth for all editable page content.
// Edit copy here without touching JSX.
// `icon` fields map to keys in src/components/icons.jsx
// =============================================================

export const site = {
  brand: { tek: 'TEK', revol: 'REVOL', sub: 'Health' },
  phone: '+18005551234',
  phoneLabel: 'Talk to an expert',
  primaryCta: 'Get a free workflow audit',
  secondaryCta: 'See how it works',
}

// ---- Top nav ----
export const navLinks = [
  { label: 'Get paid faster', href: '#paid' },
  { label: 'Fill the pipeline', href: '#pipeline' },
  { label: 'Keep your people', href: '#people' },
  { label: 'Pricing', href: '#pricing' },
]

// ---- Hero ----
export const hero = {
  eyebrow: 'Built by the team behind CareOS & ClaimShield',
  h1: [
    { text: 'The work that drains your agency, handled by AI that ' },
    { text: 'knows home care', accent: true },
  ],
  sub: 'Documentation, intake, billing, eligibility, staffing — the operational load that caps your growth and burns out your people. TekRevol builds AI that takes it off their plate. See what each one is costing you, then see it gone.',
  primaryCta: 'Find my biggest leak',
  secondaryCta: 'See how it works',
  proof: [
    { n: '500', accent: '+', label: 'Products shipped since 2018' },
    { n: '4.8', accent: '★', label: 'Clutch · 83+ reviews' },
    { n: 'HIPAA', accent: '', label: 'Compliance-conscious by default' },
  ],
}

// ---- Hero audit form ----
export const auditForm = {
  tag: 'Free · No obligation',
  heading: 'Start with a free workflow audit',
  subtext:
    "Tell us where the admin time goes. We'll map the one workflow bleeding you the most and show you the dollar figure — on a 30-minute call.",
  caregiverOptions: ['Under 25', '25–75', '75–200', '200+'],
  painOptions: [
    'Documentation',
    'Intake & referrals',
    'Billing & denials',
    'Eligibility',
    'Scheduling',
    'Not sure yet',
  ],
  submit: 'Get my free audit',
  assurance: 'Your information stays with TekRevol. No spam, ever.',
  successHeading: "You're booked in.",
  successBody:
    "We'll reach out within one business day to schedule your free workflow audit. Keep an eye on your inbox.",
}

// ---- Trust strip ----
export const trust = {
  lead: 'Runs on the tools your agency already uses',
  // Home care EMR / EVV systems (recognizable to an agency owner)
  logos: [
    { name: 'Kinnser', sub: '/ WellSky' },
    { name: 'Axxess', sub: '' },
    { name: 'HHAeXchange', sub: '' },
    { name: 'MatrixCare', sub: '' },
    { name: 'Sandata', sub: '' },
    { name: 'Stedi', sub: '' },
  ],
  badges: [
    { icon: 'star', strong: 'Clutch 4.8', muted: ' / 83+ reviews' },
    { icon: 'trophy', strong: 'Inc. 5000', muted: ' / 2024' },
    { icon: 'trophy', strong: 'Capital Factory', muted: ' member' },
    { icon: 'shield', strong: 'HIPAA-aware', muted: ' builds' },
  ],
}

// ---- Problem stats (emotional anchor) ----
export const problem = {
  kicker: 'The math agencies live with',
  h2: "You're not short on demand. You're short on hours.",
  body: "Home care is the rare business turning away revenue it could win — not for lack of clients, but because the back office can't keep up. Charting eats nights. Referrals go to whoever answers first. Claims get denied and never reworked. Caregivers walk out the door faster than you can hire. None of it is a strategy problem. It's an hours problem — and that's exactly what AI is built to fix.",
  stats: [
    { big: '79%', label: 'caregiver turnover, industry-wide' },
    { big: '11.6%', label: 'claims denied on first pass' },
    { big: '30–40%', label: 'after-hours referrals lost to a faster agency' },
    { big: '2–3 hrs', label: 'nightly charting, per nurse' },
  ],
}

// ---- Three pillars (core routing section) ----
export const pillars = {
  kicker: 'Three problems. One platform.',
  h2: 'Pick the one bleeding you the most',
  sub: "Each opens a calculator that turns your agency's real numbers into a dollar figure. No demo required to see it.",
  cards: [
    {
      id: 'paid',
      icon: 'receipt',
      title: 'Get paid faster',
      oneLiner: 'Stop losing revenue to denials and documentation lag.',
      links: [
        { label: 'Denial prevention / RCM', route: '/denial-prevention' },
        { label: 'Documentation / OASIS scribe', route: '/documentation' },
        { label: 'Eligibility / re-auth tracking', route: '/eligibility' },
      ],
    },
    {
      id: 'pipeline',
      icon: 'funnel',
      title: 'Fill the pipeline',
      oneLiner: 'Win every referral instead of losing it to a faster agency.',
      links: [
        { label: 'Referral intake / speed', route: '/referral-intake' },
        { label: 'Family communication portal', route: '/family-portal' },
      ],
    },
    {
      id: 'people',
      icon: 'users',
      title: 'Keep your people',
      oneLiner: 'Cut the turnover that quietly costs you six figures a year.',
      links: [
        { label: 'Caregiver matching / retention', route: '/caregiver-retention' },
        { label: 'Scheduling / call-off cover', route: '/scheduling' },
        { label: 'EVV compliance integrity', route: '/evv-compliance' },
      ],
    },
  ],
}

// ---- Why TekRevol ----
export const whyUs = {
  kicker: 'Why agencies choose us',
  h2: 'Generic automation breaks the moment it hits a payer rule',
  sub: "Off-the-shelf bots don't know what an OASIS assessment is or why a missing F2F kills a claim. We do — because we already build the systems that run home care operations.",
  cards: [
    {
      icon: 'chart',
      title: "We've built this before",
      body: "We didn't read about home care in a deck. We build CareOS and ClaimShield — live, production systems running real agency operations — so the automation understands admissions, episodes, and clean claims out of the box.",
    },
    {
      icon: 'target',
      title: 'Money where the leak is',
      body: "Every engagement starts with a workflow audit that finds the one place you're losing the most — then we fix that first and prove it on your data before expanding. You see value in weeks, not a year-long rollout.",
    },
    {
      icon: 'stack',
      title: 'Sits on your stack',
      body: 'We integrate with the EMR and EVV systems you already run — Kinnser, Axxess, HHAeXchange, MatrixCare, Sandata. No rip and replace. Your system of record stays exactly where it is.',
    },
    {
      icon: 'shield',
      title: 'Compliance built in',
      body: 'HIPAA-aware architecture, audit trails, role-based access, and a BAA in place from day one — designed in from the first line of code, never bolted on at the end.',
    },
  ],
}

// ---- Delivery rail ----
export const delivery = {
  kicker: 'How we deliver',
  h2: 'From audit to live in weeks, not quarters',
  sub: 'A path that respects how complex care operations are — and gets you running without disrupting a single visit.',
  steps: [
    {
      title: 'Workflow audit',
      body: 'We map where the hours and dollars actually go and pinpoint the one leak to close first.',
    },
    {
      title: 'Pilot scope',
      body: 'One use case, one team, your real data. Tight and measurable.',
    },
    {
      title: 'Integrate',
      body: 'We connect to your EMR and EVV stack and test against live records before anything touches a patient.',
    },
    {
      title: 'Go live',
      body: 'We launch, measured against the baseline we captured in the audit.',
    },
    {
      title: 'Scale',
      body: 'We expand across use cases as each one proves out, so savings compound month over month.',
    },
  ],
}

// ---- Mid CTA ----
export const midCta = {
  h2: 'Scale your operations without compromising compliance',
  body: 'See exactly what AI automation would save your agency — in a free 30-minute workflow audit, built from your real numbers.',
  cta: 'Book your free audit',
}

// ---- Outcomes ----
export const outcomes = {
  kicker: 'What teams see',
  h2: 'Hours returned and dollars collected — not science projects',
  sub: "We measure success in clinician hours given back and claims rescued, built from real agency data during your audit. Ranges below reflect what's been reported across the industry; your audit produces your number.",
  cards: [
    {
      big: '45 → 5',
      unit: 'min',
      label: 'Charting time per visit',
      desc: 'Ambient documentation drops post-visit charting from up to 45 minutes to about 5, giving clinicians back their evenings and capacity for 2–3 more visits a day.',
    },
    {
      big: 'Up to 42',
      unit: '%',
      label: 'Fewer claim denials',
      desc: 'Front-end eligibility checks and pre-submission scrubbing cut the denials that, left alone, mostly never get reworked.',
    },
    {
      big: '+20',
      unit: '%',
      label: 'Referral conversion',
      desc: 'Responding in minutes instead of days wins the referrals that today walk to whoever answers first.',
    },
  ],
}

// ---- Quiet credibility line ----
export const credLine =
  'TekRevol has shipped 500+ products since 2018 and runs a dedicated delivery team out of Austin. You stay focused on care; we handle the engineering.'

// ---- FAQ ----
export const faq = {
  kicker: 'Before you book',
  h2: 'Frequently asked questions',
  items: [
    {
      q: 'Is this HIPAA compliant?',
      a: 'Yes. Every build uses HIPAA-aware architecture with audit trails, role-based access control, and a Business Associate Agreement in place. Compliance is designed in from the first line, not bolted on at the end.',
    },
    {
      q: 'Will it work with my EMR — Kinnser, Axxess, HHAeXchange?',
      a: 'In most cases, yes. We integrate with the common home care EMRs, EVV platforms, and clearinghouses you already run. The free audit confirms exactly what connects and how before any work begins — and your system of record stays in place.',
    },
    {
      q: 'Do I have to replace my current software?',
      a: 'No. We sit on top of your existing stack and automate the work around it. Nothing gets ripped out. That’s the whole point — you keep what works and we remove the manual load.',
    },
    {
      q: "How long until we're live?",
      a: 'A single workflow can go live in a few weeks. We start with the one costing you the most, prove it on your real data, then expand — so you see value early instead of waiting on a year-long rollout.',
    },
    {
      q: 'What does the free audit actually include?',
      a: 'A 30-minute call where we map your highest-cost workflows, identify the best candidate to automate first, and build a savings estimate from your real numbers. No obligation, no slide deck — just a clear picture of what’s possible and what it’s worth.',
    },
    {
      q: 'Why TekRevol over building it in-house?',
      a: 'We already build the systems that run home care operations — CareOS and ClaimShield are live products, not concepts. You get enterprise-grade automation without standing up an AI department. You focus on care; we handle the engineering.',
    },
  ],
}

// ---- Final CTA ----
export const finalCta = {
  h2: 'Your team shouldn’t run on paperwork',
  body: 'Book a free workflow audit and see what AI automation would give back to your agency — in hours, and in dollars.',
  primaryCta: { label: 'Book your free audit', target: '#audit' },
  secondaryCta: { label: 'Or call us directly', target: `tel:${site.phone}` },
}

// ---- Footer ----
export const footer = {
  tagline: 'Get paid faster · Fill the pipeline · Keep your people',
  location: 'Austin, TX · A Revol Ventures company',
  legal: ['Privacy Policy', 'Terms', 'Contact'],
  copyright: '© TekRevol 2026',
}

// ---- Inner page metadata (calculator stubs) ----
export const innerPages = {
  '/denial-prevention': {
    pillar: 'Get paid faster',
    title: 'Denial prevention / RCM',
    blurb:
      'See what first-pass denials are costing you each month — and how much front-end scrubbing wins back.',
  },
  '/documentation': {
    pillar: 'Get paid faster',
    title: 'Documentation / OASIS scribe',
    blurb:
      'Calculate the clinician hours lost to charting and what ambient documentation gives back.',
  },
  '/eligibility': {
    pillar: 'Get paid faster',
    title: 'Eligibility / re-auth tracking',
    blurb:
      'Quantify revenue lost to lapsed authorizations and eligibility gaps before they become write-offs.',
  },
  '/referral-intake': {
    pillar: 'Fill the pipeline',
    title: 'Referral intake / speed',
    blurb:
      'Model the referrals you lose to slow response — and the revenue of winning them back.',
  },
  '/family-portal': {
    pillar: 'Fill the pipeline',
    title: 'Family communication portal',
    blurb:
      'Estimate the retention and referral lift from keeping families informed automatically.',
  },
  '/caregiver-retention': {
    pillar: 'Keep your people',
    title: 'Caregiver matching / retention',
    blurb:
      'Put a dollar figure on turnover — and what better matching saves you each year.',
  },
  '/scheduling': {
    pillar: 'Keep your people',
    title: 'Scheduling / call-off cover',
    blurb:
      'Calculate the cost of call-offs and unfilled shifts, and the value of automated coverage.',
  },
  '/evv-compliance': {
    pillar: 'Keep your people',
    title: 'EVV compliance integrity',
    blurb:
      'See the exposure from EVV exceptions and what airtight compliance protects.',
  },
}
