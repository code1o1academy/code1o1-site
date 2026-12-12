/* global process */
// Receives the "Book a demo" form and saves it as a lead in Code1o1's HubSpot.
// Needs the HUBSPOT_TOKEN environment variable in Vercel: a HubSpot Service Key
// (Settings > Integrations > Service Keys) with the crm.objects.contacts.write scope.
// Without it the form falls back to WhatsApp, so no request is lost.

const clean = v => String(v ?? '').trim().slice(0, 200)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false })
  }

  const token = process.env.HUBSPOT_TOKEN
  if (!token) return res.status(503).json({ ok: false, error: 'not_configured' })

  let body = req.body
  if (typeof body === 'string') {
    try { body = JSON.parse(body) } catch { body = {} }
  }
  body = body || {}

  const name = clean(body.name)
  const phone = clean(body.phone)
  if (!name || !/^\+?[\d\s()-]{7,20}$/.test(phone)) {
    return res.status(400).json({ ok: false, error: 'invalid' })
  }

  const details = [
    ['Student grade', body.grade],
    ['Course of interest', body.course],
    ['Preferred mode', body.mode],
    ['Submitted from', body.page],
  ]
    .filter(([, v]) => clean(v))
    .map(([k, v]) => `${k}: ${clean(v)}`)

  try {
    const r = await fetch('https://api.hubapi.com/crm/v3/objects/contacts', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        properties: {
          firstname: name,
          phone,
          message: ['Website demo request', ...details].join('\n'),
          lifecyclestage: 'lead',
          hs_lead_status: 'NEW',
        },
      }),
    })
    if (!r.ok) {
      console.error('hubspot error', r.status, (await r.text()).slice(0, 500))
      return res.status(502).json({ ok: false })
    }
    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('hubspot request failed', err)
    return res.status(502).json({ ok: false })
  }
}
