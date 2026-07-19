import Icon from './Icon.jsx'
import { testimonials } from '../data.js'

const initials = (name) =>
  name.split(' ').map((w) => w[0]).slice(0, 2).join('')

export default function Testimonials() {
  return (
    <section className="section" style={{ background: 'var(--paper-2)' }} data-screen-label="Testimonials">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Straight From Customers</span>
          <h2 className="h2" style={{ marginTop: 16 }}>What Cape Town Says</h2>
          <p className="lead">
            No edited marketing fluff — real words from real jobs across the Cape and Eastern Cape.
          </p>
        </div>
        <div className="testi-grid" id="testiGrid">
          {testimonials.map((t, i) => (
            <article className="testi reveal" data-delay={(i % 3) + 1} key={t.name}>
              <div className="testi__stars">
                {Array.from({ length: t.stars }).map((_, s) => (
                  <Icon key={s} name="star" />
                ))}
              </div>
              <p className="testi__quote">{t.quote}</p>
              <div className="testi__who">
                <span className="testi__avatar">{initials(t.name)}</span>
                <span>
                  <b>{t.name}</b>
                  <span>{t.role}</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
