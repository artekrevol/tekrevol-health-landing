// Single place that ships a lead to the form-submission service (Web3Forms),
// which emails the result to the address configured on the access key.
// Used by both the hero AuditForm and the calculator CTA so there's one
// integration point to maintain.
//
// submitLead(payload, { source, page }) -> { ok: boolean, error?: string, data?: object }
//   payload : the existing lead payload (shape preserved, spread as-is)
//   source  : short label for the lead origin, e.g. 'audit-form' | 'calculator'
//   page    : page identifier, e.g. 'Home' | '/denial-prevention'

const ENDPOINT = 'https://api.web3forms.com/submit'

export async function submitLead(payload, { source = 'site', page = '' } = {}) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY

  if (!accessKey) {
    return {
      ok: false,
      error: 'Form is not configured (missing VITE_WEB3FORMS_KEY).',
    }
  }

  const body = {
    ...payload, // keep the existing payload shape / field capture intact
    access_key: accessKey,
    from_name: 'TekRevol Site',
    subject: `New ${source} lead — ${page}`,
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    })
    const data = await res.json().catch(() => ({}))

    if (res.ok && data.success) {
      return { ok: true, data }
    }
    return { ok: false, error: data.message || `Request failed (${res.status})` }
  } catch (err) {
    return { ok: false, error: err?.message || 'Network error — please try again.' }
  }
}
