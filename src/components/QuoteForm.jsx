import { useState } from 'react'
import {
  serviceOptions,
  PHONE_DISPLAY,
  PHONE_TEL,
  AIRTABLE_FORM_URL,
  CONSENT_TEXT,
} from '../data.js'

const EMPTY = { service: '', name: '', phone: '', suburb: '', consent: false }

/* The note that sits under either form. POPIA s18 says a person must be told
   who is collecting their information and what it will be used for at the point
   of collection, so the notice has to be on the form itself, not only on the
   privacy policy page. */
function CollectionNotice() {
  return (
    <p className="qnote qnote--legal">
      We use these details only to call you back and quote on the job. We never
      sell them or send marketing you did not ask for. See our{' '}
      <a href="/privacy-policy">Privacy Policy</a>.
    </p>
  )
}

/* Once an Airtable form URL is configured in data.js the embed replaces the
   built-in form. The consent checkbox and the privacy link then have to live
   inside the Airtable form as well, because the submission happens inside the
   iframe and this page never sees it. */
function AirtableForm() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      {/* The embed sits in the hero, so it is above the fold and must load
          eagerly: loading="lazy" makes the browser hold the request back until
          after the page's own load event, which is what made the form appear
          seconds late. index.html preconnects to Airtable so this request goes
          out on a warm connection.

          Airtable paints the iframe white before its own JS has drawn the
          fields, so the frame is kept transparent over a skeleton until onLoad
          fires. That swaps a white flash for something that matches the card. */}
      <div className={'qform__embedwrap' + (loaded ? ' is-loaded' : '')}>
        <iframe
          className="qform__embed"
          src={AIRTABLE_FORM_URL}
          title="Request a plumbing quote"
          loading="eager"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
        />
      </div>
      <CollectionNotice />
      <p className="qnote">
        Or call <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>. A plumber answers, day or night.
      </p>
    </>
  )
}

export default function QuoteForm({ onSubmitted }) {
  const [form, setForm] = useState(EMPTY)

  if (AIRTABLE_FORM_URL) return <AirtableForm />

  const update = (e) => {
    const { name, type, value, checked } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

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
      {/* Consent is opt in and unticked by default, as POPIA s1 requires it to
          be voluntary, specific and informed. */}
      <label className="qconsent">
        <input name="consent" type="checkbox" checked={form.consent} onChange={update} required />
        <span>{CONSENT_TEXT}</span>
      </label>
      <button type="submit" className="btn btn-primary btn-lg btn-block">Get My Quote</button>
      <CollectionNotice />
      <p className="qnote">
        Or call <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>. A plumber answers, day or night.
      </p>
    </form>
  )
}
