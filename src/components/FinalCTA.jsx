import Icon from './Icon.jsx'
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from '../data.js'

export default function FinalCTA() {
  return (
    <section className="section final-cta" id="quote" data-screen-label="Final CTA">
      <div className="container">
        <div className="final-cta__card reveal">
          <div>
            <span className="eyebrow" style={{ color: 'var(--accent)' }}>Get it sorted</span>
            <h2 className="text-balance" style={{ marginTop: 14 }}>
              Need a plumber you can actually trust?
            </h2>
            <p className="text-pretty">
              No call-out fee to get a quote. No pushy upsells. Just a straight price and a job done right — book Wessels today.
            </p>
          </div>
          <div className="btn-cluster">
            <a href={PHONE_TEL} className="btn btn-primary btn-lg btn-block">
              <Icon name="phone" strokeWidth="2" />
              {PHONE_DISPLAY}
            </a>
            <a href={WHATSAPP} className="btn btn-ghost btn-lg btn-block">Request A Free Quote</a>
          </div>
        </div>
      </div>
    </section>
  )
}
