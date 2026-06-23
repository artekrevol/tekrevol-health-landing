import { useState } from 'react'
import { auditForm } from '../data/content'
import { submitLead } from '../lib/submitLead'

const initialState = {
  name: '',
  email: '',
  phone: '',
  caregivers: auditForm.caregiverOptions[0],
  painArea: auditForm.painOptions[0],
}

export default function AuditForm() {
  const [values, setValues] = useState(initialState)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const update = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (submitting) return
    setError('')
    setSubmitting(true)

    // Single payload object (shape preserved). Emailed via the shared helper.
    const payload = { ...values, submittedAt: new Date().toISOString() }
    const result = await submitLead(payload, { source: 'audit-form', page: 'Home' })

    setSubmitting(false)
    if (result.ok) {
      setSubmitted(true) // success only on a successful response
    } else {
      // keep the user's entered data so they can retry
      setError('We couldn’t send your request. Please try again.')
    }
  }

  return (
    <div
      id="audit"
      className="relative order-first rounded-[20px] bg-white p-[30px] pb-[26px] text-ink shadow-card lg:order-none"
    >
      {/* floating orange tag */}
      <span className="absolute -top-[13px] left-[30px] rounded-[20px] bg-orange px-3.5 py-1.5 font-display text-[11.5px] font-bold uppercase tracking-[.06em] text-white shadow-btn">
        {auditForm.tag}
      </span>

      {submitted ? (
        <div className="px-1.5 py-6 text-center">
          <div className="mx-auto mb-[18px] flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#3FA66A]/[.12]">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#3FA66A" strokeWidth="2.4">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <h3 className="mb-2 font-display text-[23px] text-ink">{auditForm.successHeading}</h3>
          <p className="text-[15px] leading-relaxed text-slate">{auditForm.successBody}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <h3 className="mb-1 mt-1.5 text-[24px] tracking-tighter2">{auditForm.heading}</h3>
          <p className="mb-5 text-[13.5px] text-slate">{auditForm.subtext}</p>

          <div className="field mb-[15px]">
            <label htmlFor="name">Full name</label>
            <input id="name" name="name" type="text" placeholder="Jane Doe" required value={values.name} onChange={update('name')} />
          </div>

          <div className="mb-[15px] grid grid-cols-2 gap-3">
            <div className="field">
              <label htmlFor="email">Work email</label>
              <input id="email" name="email" type="email" placeholder="jane@agency.com" required value={values.email} onChange={update('email')} />
            </div>
            <div className="field">
              <label htmlFor="phone">Phone</label>
              <input id="phone" name="phone" type="tel" placeholder="(555) 000-0000" required value={values.phone} onChange={update('phone')} />
            </div>
          </div>

          <div className="field mb-[15px]">
            <label htmlFor="caregivers">Caregivers on staff</label>
            <select id="caregivers" name="caregivers" value={values.caregivers} onChange={update('caregivers')}>
              {auditForm.caregiverOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>

          <div className="field mb-[15px]">
            <label htmlFor="painArea">Where does the time go?</label>
            <select id="painArea" name="painArea" value={values.painArea} onChange={update('painArea')}>
              {auditForm.painOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary mt-1.5 w-full justify-center py-4 text-[16px] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? 'Sending…' : auditForm.submit}
          </button>

          {error && (
            <p role="alert" className="mt-3 text-center text-[13px] font-semibold text-[#D93B3B]">
              {error}
            </p>
          )}

          <div className="mt-3.5 flex items-center justify-center gap-2 text-center text-[12.5px] text-slateMuted">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#3FA66A" strokeWidth="2" className="flex-shrink-0">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
            </svg>
            {auditForm.assurance}
          </div>
        </form>
      )}
    </div>
  )
}
