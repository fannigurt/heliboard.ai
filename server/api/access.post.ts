// Early-access requests: validate the form and email it to the admin through Resend.
// Needs NUXT_RESEND_API_KEY and NUXT_ADMIN_EMAIL (and optionally NUXT_RESEND_FROM) set in the environment.

interface AccessRequest {
  name?: unknown
  email?: unknown
  company?: unknown
  projects?: unknown
  website?: unknown
}

const clean = (v: unknown, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '\'': '&#39;' })[c]!)

export default defineEventHandler(async (event) => {
  const { resendApiKey, adminEmail, resendFrom } = useRuntimeConfig(event)
  if (!resendApiKey || !adminEmail) {
    throw createError({ statusCode: 503, statusMessage: 'The form is not configured yet' })
  }

  const body = await readBody<AccessRequest>(event)

  // Honeypot: real people never fill the hidden "website" field
  if (clean(body?.website)) return { ok: true }

  const name = clean(body?.name, 100)
  const email = clean(body?.email, 200)
  const company = clean(body?.company, 150)
  const projects = clean(body?.projects, 40)

  if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
    throw createError({ statusCode: 400, statusMessage: 'Please add your name and a work email' })
  }

  const rows: [string, string][] = [
    ['Name', name],
    ['Work email', email],
    ['Company', company || '-'],
    ['Active projects', projects || '-']
  ]

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${resendApiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: resendFrom || 'Heliboard <onboarding@resend.dev>',
      to: [adminEmail],
      reply_to: email,
      subject: `Early access request: ${name}${company ? `, ${company}` : ''}`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
      html: `<h2>New early access request</h2><table cellpadding="6">${rows
        .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escapeHtml(v)}</td></tr>`)
        .join('')}</table>`
    })
  }).catch(() => null)

  if (!res?.ok) {
    console.error('Resend error', res?.status, res ? await res.text() : 'network error')
    throw createError({ statusCode: 502, statusMessage: 'Could not send the request, please try again' })
  }

  return { ok: true }
})
