import { useState } from 'react'
import { contact, services } from '../content.js'

// FormSubmit (formsubmit.co) emails each enquiry to the address below. No server or key needed.
const ENDPOINT = `https://formsubmit.co/ajax/${contact.email}`

const empty = { name: '', company: '', email: '', phone: '', service: services[0].name, role: '', message: '', honey: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const subject = `Hiring enquiry from ${form.company}: ${form.role}`
  const details = `Name: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\nRole: ${form.role}\n\n${form.message}`

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          company: form.company,
          email: form.email, // used as the reply-to address
          phone: form.phone,
          service: form.service,
          role: form.role,
          message: form.message,
          _subject: subject,
          _template: 'table',
          _honey: form.honey, // hidden field that only bots fill in
        }),
        signal: AbortSignal.timeout(15000),
      })
      const data = await res.json()
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message)
      setForm(empty)
      setStatus('sent')
    } catch {
      setStatus('failed') // keep what was typed so nothing is lost
    }
  }

  return (
    <section className="section contact" id="contact">
      <div className="wrap contact-grid">
        <div>
          <h2>Tell us who you need to hire</h2>
          <p className="lede">Share the role and we will take it from there.</p>
          <dl>
            <dt>Call</dt>
            <dd><a href={contact.phoneHref}>{contact.phone}</a></dd>
            <dt>Email</dt>
            <dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
            <dt>Visit</dt>
            <dd>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`} target="_blank" rel="noreferrer">
                {contact.address}
              </a>
            </dd>
          </dl>
        </div>
        <form onSubmit={submit}>
          <label>Your name<input required autoComplete="name" value={form.name} onChange={set('name')} /></label>
          <label>Company<input required autoComplete="organization" value={form.company} onChange={set('company')} /></label>
          <label>Work email<input required type="email" autoComplete="email" value={form.email} onChange={set('email')} /></label>
          <label>Phone (optional)<input type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} /></label>
          <label>
            Service
            <select value={form.service} onChange={set('service')}>
              {services.map((s) => <option key={s.name}>{s.name}</option>)}
            </select>
          </label>
          <label>Role you are hiring for<input required value={form.role} onChange={set('role')} /></label>
          <label className="full">Anything else we should know<textarea rows="4" value={form.message} onChange={set('message')} /></label>
          <input className="honey" tabIndex="-1" autoComplete="off" aria-hidden="true" value={form.honey} onChange={set('honey')} />
          <button className="btn btn-ink full" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending enquiry' : 'Send enquiry'}
          </button>
          <div className={`form-note full ${status}`} role="status">
            {status === 'sent' && 'Enquiry sent. We will get back to you on the email you shared.'}
            {status === 'failed' && (
              <>
                Your enquiry was not sent. <a href={`mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(details)}`}>Email it instead</a> to {contact.email}, or <a href={contact.whatsappHref} target="_blank" rel="noreferrer">message us on WhatsApp</a>.
              </>
            )}
            {(status === 'idle' || status === 'sending') && 'Your details are sent to GreyDot through FormSubmit, an email delivery service.'}
          </div>
        </form>
      </div>
    </section>
  )
}
