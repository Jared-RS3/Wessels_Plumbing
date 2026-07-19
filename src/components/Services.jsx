import Icon from './Icon.jsx'
import { services } from '../data.js'

export default function Services() {
  return (
    <section className="section" id="services" data-screen-label="Services">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">What We Do</span>
          <h2 className="h2" style={{ marginTop: 16 }}>Plumbing Services, A&nbsp;to&nbsp;Z</h2>
          <p className="lead">
            From a 2am burst pipe to a full bathroom strip-out — if it carries water, we work on it. Pick a job, or just pick up the phone.
          </p>
        </div>
        <div className="services-grid" id="servicesGrid">
          {services.map((s, i) => (
            <article className="svc-card reveal" data-delay={(i % 3) + 1} key={s.title}>
              <div className="svc-ic"><Icon name={s.icon} /></div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <a href="#quote" className="svc-more">
                Learn More <Icon name="arrow" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
