import { useMemo, useState } from 'react'
import { ArrowRight } from '../icons'
import { submitLead } from '../../lib/submitLead'

// Self-assessment used in place of the ROI calculator on pages where a
// readiness score fits better than a dollar figure (e.g. /family-portal).
// Mirrors CalculatorSection's layout (light section → dark panel → #book CTA card)
// and its pending/error/success lead-submission UX via submitLead.
//
// config (data) = {
//   kicker, h2, sub,
//   questions: [{ key, label }],      // each scored on the OPTIONS scale below
//   tiers:     [{ min, label, tone, blurb }],  // min = % threshold, sorted desc
//   cta:       { headlineLabel, heading, body, button },
// }
const OPTIONS = [
  { label: 'Not yet', value: 0 },
  { label: 'Sometimes', value: 1 },
  { label: 'Consistently', value: 2 },
]
const MAX_PER_Q = 2

const toneText = {
  good: 'text-[#5BD08A]',
  warn: 'text-orange',
  bad: 'text-[#FF9A8B]',
}

export default function SelfAssessment({ data, page }) {
  const { kicker, h2, sub, questions, tiers, cta } = data
  const [answers, setAnswers] = useState({})
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const { answeredCount, complete, pct, rawScore, maxScore, tier } = useMemo(() => {
    const answered = questions.filter((q) => answers[q.key] != null)
    const raw = answered.reduce((s, q) => s + answers[q.key], 0)
    const max = questions.length * MAX_PER_Q
    const isComplete = answered.length === questions.length
    const percent = isComplete ? Math.round((raw / max) * 100) : 0
    const matched = isComplete
      ? [...tiers].sort((a, b) => b.min - a.min).find((t) => percent >= t.min) ?? null
      : null
    return {
      answeredCount: answered.length,
      complete: isComplete,
      pct: percent,
      rawScore: raw,
      maxScore: max,
      tier: matched,
    }
  }, [answers, questions, tiers])

  const setAnswer = (key, value) => setAnswers((a) => ({ ...a, [key]: value }))

  const handleBook = async () => {
    if (submitting) return
    setError('')
    setSubmitting(true)

    // Same payload pattern as the calculator CTA — pre-scored with the readiness
    // result the prospect just saw.
    const payload = {
      page,
      assessment: {
        answers,
        rawScore,
        maxScore,
        scorePct: complete ? pct : null,
        tier: tier?.label ?? null,
      },
      submittedAt: new Date().toISOString(),
    }
    const res = await submitLead(payload, { source: 'self-assessment', page })

    setSubmitting(false)
    if (res.ok) {
      setSent(true) // success only on a successful response
    } else {
      setError('We couldn’t send your request. Please try again.')
    }
  }

  return (
    <section id="assessment" className="scroll-mt-20 bg-mist py-[84px]">
      <div className="wrap">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="kicker">{kicker}</span>
          <h2 className="text-[clamp(28px,3.4vw,42px)] text-ink">{h2}</h2>
          {sub && <p className="mt-4 text-[17px] leading-relaxed text-slate">{sub}</p>}
        </div>

        <div className="mx-auto max-w-[980px]">
          {/* dark panel: questions (left) + live result (right) */}
          <div className="overflow-hidden rounded-[20px] border border-white/[.08] bg-gradient-to-b from-navyCard to-navyBand shadow-card">
            <div className="grid grid-cols-1 gap-px lg:grid-cols-[1.15fr_.85fr]">
              {/* questions */}
              <div className="bg-navy/30 p-7 sm:p-9">
                <h3 className="mb-1 font-display text-[13px] font-semibold uppercase tracking-[.14em] text-orange">
                  Your family engagement today
                </h3>
                <p className="mb-7 text-[13.5px] text-[#9DB0BD]">
                  Answer honestly — {answeredCount}/{questions.length} answered.
                </p>

                <div className="flex flex-col gap-6">
                  {questions.map((q, idx) => (
                    <div key={q.key}>
                      <label className="mb-2.5 block text-[14px] font-semibold text-white">
                        <span className="text-orange">{idx + 1}.</span> {q.label}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {OPTIONS.map((opt) => {
                          const selected = answers[q.key] === opt.value
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => setAnswer(q.key, opt.value)}
                              className={`rounded-pill border px-4 py-2 text-[13px] font-semibold transition-colors ${
                                selected
                                  ? 'border-orange bg-orange text-white'
                                  : 'border-white/15 bg-white/[.04] text-[#C2CDD6] hover:border-white/40'
                              }`}
                            >
                              {opt.label}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* live result */}
              <div className="flex flex-col justify-center gap-4 p-7 sm:p-9">
                <div className="rounded-[14px] border border-orange/40 bg-orange/[.08] p-6">
                  <div className="text-[12.5px] font-semibold uppercase tracking-[.08em] text-[#9DB0BD]">
                    Engagement readiness
                  </div>
                  {complete ? (
                    <>
                      <div className="mt-1.5 font-display text-[44px] font-extrabold leading-none tracking-tightest text-orange tabular-nums">
                        {pct}%
                      </div>
                      <div className={`mt-3 font-display text-[20px] font-extrabold ${toneText[tier?.tone] ?? 'text-white'}`}>
                        {tier?.label}
                      </div>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-[#B6C5D0]">{tier?.blurb}</p>
                    </>
                  ) : (
                    <>
                      <div className="mt-1.5 font-display text-[44px] font-extrabold leading-none tracking-tightest text-[#3A5366] tabular-nums">
                        —
                      </div>
                      <p className="mt-3 text-[13.5px] leading-relaxed text-[#9DB0BD]">
                        Answer all {questions.length} questions to see your engagement-readiness
                        score and where you stand.
                      </p>
                    </>
                  )}
                </div>
                <p className="text-[12px] leading-relaxed text-[#7E92A3]">
                  A directional self-assessment from your own answers — not a clinical or industry
                  benchmark. Your audit produces the real picture.
                </p>
              </div>
            </div>
          </div>

          {/* CTA card — carries the readiness result into the lead payload */}
          <div
            id="book"
            className="relative mt-6 scroll-mt-20 overflow-hidden rounded-[20px] border border-white/[.08] bg-navy p-8 text-white sm:p-10"
          >
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full"
              style={{ background: 'radial-gradient(circle,rgba(244,122,31,.22),transparent 70%)' }}
            />
            <div className="relative flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
              <div className="md:max-w-[480px]">
                <div className="mb-1 text-[12.5px] font-semibold uppercase tracking-[.1em] text-[#9DB0BD]">
                  {cta.headlineLabel}
                </div>
                <div className="font-display text-[44px] font-extrabold leading-none tracking-tightest text-orange tabular-nums">
                  {complete ? `${pct}%` : '—'}
                  {complete && tier && (
                    <span className={`ml-3 align-middle text-[20px] ${toneText[tier.tone] ?? ''}`}>
                      {tier.label}
                    </span>
                  )}
                </div>
                <h3 className="mt-5 text-[23px] tracking-tighter2 text-white">{cta.heading}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#B6C5D0]">{cta.body}</p>
              </div>

              <div className="shrink-0">
                {sent ? (
                  <div className="flex items-center gap-3 rounded-[14px] border border-[#3FA66A]/30 bg-[#3FA66A]/10 px-5 py-4">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5BD08A" strokeWidth="2.4">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span className="text-[14.5px] font-semibold text-white">
                      Booked — we’ll be in touch within one business day.
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col items-start gap-2">
                    <button
                      type="button"
                      onClick={handleBook}
                      disabled={submitting}
                      className="btn btn-primary btn-arrow disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {submitting ? 'Sending…' : cta.button}
                      {!submitting && <ArrowRight />}
                    </button>
                    {error && (
                      <p role="alert" className="text-[13px] font-semibold text-[#FF9A8B]">
                        {error}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
