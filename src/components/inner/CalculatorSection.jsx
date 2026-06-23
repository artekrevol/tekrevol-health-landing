import { useState } from 'react'
import ROICalculator from './ROICalculator'
import { ArrowRight } from '../icons'
import { formatValue } from '../../lib/format'
import { submitLead } from '../../lib/submitLead'

// Light section wrapping the dark ROI calculator panel + a CTA card that reads
// the live computed headline figure into a lead payload (console.log for now).
export default function CalculatorSection({ data, page }) {
  const { kicker, h2, sub, config, cta } = data
  const [result, setResult] = useState({ values: {}, outputs: {} })
  const [booked, setBooked] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  // Locate the output that drives the headline figure for its format.
  const headlineOutput = config.outputs.find((o) => o.key === cta.headlineKey)
  const headlineValue = result.outputs[cta.headlineKey]
  const headlineDisplay =
    headlineValue != null ? formatValue(headlineValue, headlineOutput?.format ?? 'currency') : '—'

  const handleBook = async () => {
    if (submitting) return
    setError('')
    setSubmitting(true)

    // Same payload pattern as the home AuditForm — pre-scored with the figure
    // the prospect just saw on the calculator. Shape preserved.
    const payload = {
      page,
      headlineMetric: cta.headlineKey,
      headlineValue: headlineValue ?? null,
      calculator: { values: result.values, outputs: result.outputs },
      submittedAt: new Date().toISOString(),
    }
    const res = await submitLead(payload, { source: 'calculator', page })

    setSubmitting(false)
    if (res.ok) {
      setBooked(true) // success only on a successful response
    } else {
      setError('We couldn’t send your request. Please try again.')
    }
  }

  return (
    <section id="calculator" className="scroll-mt-20 bg-mist py-[84px]">
      <div className="wrap">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="kicker">{kicker}</span>
          <h2 className="text-[clamp(28px,3.4vw,42px)] text-ink">{h2}</h2>
          {sub && <p className="mt-4 text-[17px] leading-relaxed text-slate">{sub}</p>}
        </div>

        <div className="mx-auto max-w-[980px]">
          <ROICalculator config={config} onChange={setResult} emphasizeKey={cta.headlineKey} />

          {/* CTA card — carries the live figure into the lead payload */}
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
                  {headlineDisplay}
                </div>
                <h3 className="mt-5 text-[23px] tracking-tighter2 text-white">{cta.heading}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#B6C5D0]">{cta.body}</p>
              </div>

              <div className="shrink-0">
                {booked ? (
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
