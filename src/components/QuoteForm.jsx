import { useState } from 'react'
import { serviceOptions, PHONE_DISPLAY, PHONE_TEL } from '../data.js'

const EMPTY = { service: '', name: '', phone: '', suburb: '' }

export default function QuoteForm({ onSubmitted }) {
  const [form, setForm] = useState(EMPTY)

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const name = form.name.trim()
    onSubmitted((name ? `Thanks ${name}! ` : 'Thanks! ') + "We'll call you back shortly.")
    setForm(EMPTY)
  }

  return (
    <form className="qform" id="quoteForm" onSubmit={handleSubmit}>
      <label className="qfield">
        <span>Service needed</span>
        <select name="service" value={form.service} onChange={update} required>
          <option value="">Choose a service…</option>
          {serviceOptions.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <div className="qrow">
        <label className="qfield">
          <span>Name</span>
          <input name="name" type="text" placeholder="Your name" value={form.name} onChange={update} required />
        </label>
        <label className="qfield">
          <span>Phone</span>
          <input name="phone" type="tel" placeholder="074 000 0000" value={form.phone} onChange={update} required />
        </label>
      </div>
      <label className="qfield">
        <span>Suburb</span>
        <input name="suburb" type="text" placeholder="e.g. Durbanville" value={form.suburb} onChange={update} required />
      </label>
      <button type="submit" className="btn btn-primary btn-lg btn-block">Get My Quote</button>
      <p className="qnote">
        Or call <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> — a plumber answers, day or night.
      </p>
    </form>
  )
}
