import { useEffect, useMemo, useState } from 'react'
import { formatValue } from '../../lib/format'

// Reusable, config-driven ROI calculator. Shared by all calculator pages.
//
// config = {
//   inputs:  [{ key, label, min, max, step, default, format }]
//   outputs: [{ key, label, format, compute(inputValues, priorOutputs) -> number }]
//   assumptionsNote: string
// }
//
// onChange({ values, outputs }) fires on every change so the parent CTA card
// can read the headline figure the user is looking at.
export default function ROICalculator({ config, onChange, emphasizeKey }) {
  const { inputs, outputs, assumptionsNote } = config

  const [values, setValues] = useState(() =>
    inputs.reduce((acc, i) => ({ ...acc, [i.key]: i.default }), {}),
  )

  // Compute outputs in declared order; each compute sees prior outputs.
  const computed = useMemo(() => {
    const result = {}
    outputs.forEach((o) => {
      result[o.key] = o.compute(values, result)
    })
    return result
  }, [values, outputs])

  // Expose values + outputs to the parent on every change.
  useEffect(() => {
    onChange?.({ values, outputs: computed })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values, computed])

  const setKey = (key) => (e) => setValues((v) => ({ ...v, [key]: Number(e.target.value) }))

  return (
    <div className="overflow-hidden rounded-[20px] border border-white/[.08] bg-gradient-to-b from-navyCard to-navyBand shadow-card">
      <div className="grid grid-cols-1 gap-px lg:grid-cols-[1.05fr_.95fr]">
        {/* ---- inputs ---- */}
        <div className="bg-navy/30 p-7 sm:p-9">
          <h3 className="mb-1 font-display text-[13px] font-semibold uppercase tracking-[.14em] text-orange">
            Your agency
          </h3>
          <p className="mb-7 text-[13.5px] text-[#9DB0BD]">Drag to match your numbers.</p>

          <div className="flex flex-col gap-7">
            {inputs.map((input) => {
              const value = values[input.key]
              const pct = ((value - input.min) / (input.max - input.min)) * 100
              return (
                <div key={input.key}>
                  <div className="mb-2.5 flex items-baseline justify-between gap-3">
                    <label htmlFor={`roi-${input.key}`} className="text-[14px] font-semibold text-white">
                      {input.label}
                    </label>
                    <span className="font-display text-[18px] font-extrabold tabular-nums text-orange">
                      {formatValue(value, input.format)}
                    </span>
                  </div>
                  <input
                    id={`roi-${input.key}`}
                    type="range"
                    className="roi-slider"
                    min={input.min}
                    max={input.max}
                    step={input.step}
                    value={value}
                    onChange={setKey(input.key)}
                    aria-valuetext={formatValue(value, input.format)}
                    style={{
                      background: `linear-gradient(to right, #F47A1F 0%, #F47A1F ${pct}%, rgba(255,255,255,.12) ${pct}%, rgba(255,255,255,.12) 100%)`,
                    }}
                  />
                  <div className="mt-1.5 flex justify-between text-[11.5px] text-[#6E8090]">
                    <span>{formatValue(input.min, input.format)}</span>
                    <span>{formatValue(input.max, input.format)}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* ---- outputs ---- */}
        <div className="flex flex-col gap-4 p-7 sm:p-9">
          {outputs.map((o, idx) => {
            // Emphasize the output that drives the CTA headline (falls back to the
            // middle card when no key is supplied).
            const isHeadline = emphasizeKey ? o.key === emphasizeKey : idx === 1
            return (
              <div
                key={o.key}
                className={`rounded-[14px] border p-5 transition-colors ${
                  isHeadline
                    ? 'border-orange/40 bg-orange/[.08]'
                    : 'border-white/[.08] bg-navyCard'
                }`}
              >
                <div className="text-[12.5px] font-semibold uppercase tracking-[.08em] text-[#9DB0BD]">
                  {o.label}
                </div>
                <div
                  className={`mt-1.5 font-display font-extrabold leading-none tracking-tightest text-orange tabular-nums ${
                    isHeadline ? 'text-[44px]' : 'text-[34px]'
                  }`}
                >
                  {formatValue(computed[o.key], o.format)}
                </div>
              </div>
            )
          })}

          {assumptionsNote && (
            <p className="mt-1 text-[12px] leading-relaxed text-[#7E92A3]">{assumptionsNote}</p>
          )}
        </div>
      </div>
    </div>
  )
}
