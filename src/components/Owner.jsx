import Icon from './Icon.jsx'
import { OWNER, PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from '../data.js'

export default function Owner() {
  return (
    <section className="section owner" id="owner" data-screen-label="Meet the Owner">
      <div className="container">
        <div className="owner-grid">
          <div className="owner-media reveal">
            <img
              className="photo"
              src={OWNER.photo}
              alt={`${OWNER.name}, ${OWNER.title} at Wessels Plumbing`}
              width="1254"
              height="1254"
              loading="lazy"
              decoding="async"
            />
            <div className="owner-media__badge">
              <span className="owner-media__name">{OWNER.name}</span>
              <span className="owner-media__role">{OWNER.title}</span>
            </div>
          </div>

          <div>
            <span className="eyebrow reveal">Meet the owner</span>
            <h2 className="h2 reveal" data-delay="1" style={{ margin: '16px 0 6px' }}>
              You deal with the owner. Every time.
            </h2>
            <p className="lead reveal" data-delay="1">{OWNER.blurb}</p>

            <div className="owner-points">
              {OWNER.points.map((p, i) => (
                <div className="owner-point reveal" data-delay={i + 1} key={p.title}>
                  <span className="owner-point__ic"><Icon name={p.icon} /></span>
                  <div>
                    <h4>{p.title}</h4>
                    <p>{p.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="owner-cta reveal" data-delay="3">
              <a href={PHONE_TEL} className="btn btn-primary">
                <Icon name="phone" strokeWidth="2" /> {PHONE_DISPLAY}
              </a>
              <a href={WHATSAPP} className="btn btn-line" target="_blank" rel="noopener">
                <Icon name="whatsapp" /> WhatsApp me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
