import Icon from './Icon.jsx'
import { PHONE_DISPLAY, PHONE_TEL } from '../data.js'

const badges = ['On call 24/7/365', 'Fully-stocked vans', 'No call-out runaround']

export default function Emergency() {
  return (
    <section className="section emergency" data-screen-label="Emergency CTA">
      <div className="container emergency__inner">
        <div className="reveal">
          <span className="eyebrow">Burst pipe? Geyser gone?</span>
          <h2 style={{ marginTop: 14 }}>Plumbing Emergency?</h2>
          <p>
            Water doesn't wait — and neither do we. A real plumber answers day or night, 365 days a year, and rolls out fully stocked to stop the damage before it spreads.
          </p>
          <div className="emergency__badges">
            {badges.map((b) => (
              <span key={b}>
                <Icon name="check" strokeWidth="2.5" /> {b}
              </span>
            ))}
          </div>
        </div>
        <div className="call-card reveal" data-delay="2">
          <div className="pulse-ring">
            <Icon name="phone" strokeWidth="2" />
          </div>
          <div className="label">Emergency line · day or night</div>
          <div className="number"><a href={PHONE_TEL}>{PHONE_DISPLAY}</a></div>
          <a href={PHONE_TEL} className="btn btn-primary btn-block btn-lg">Call Now</a>
        </div>
      </div>
    </section>
  )
}
