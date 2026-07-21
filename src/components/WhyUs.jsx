import Icon from './Icon.jsx'
import { whyItems } from '../data.js'

export default function WhyUs() {
  return (
    <section className="section" id="why" style={{ background: 'var(--paper-2)' }} data-screen-label="Why Choose Us">
      <div className="container">
        <div className="why-grid">
          <div className="why-media reveal">
            <img
              className="photo"
              src="/uploads/f7db5f0d-f830-412f-aebb-602db1374adc.webp"
              alt="Wessels Plumbing plumber on a call-out in the Eastern Cape"
              loading="lazy"
              decoding="async"
            />
            <div className="why-media__badge">
              <div className="num">6</div>
              <div className="lbl"><b>Years</b> on the tools across the<br />Cape &amp; Eastern Cape</div>
            </div>
          </div>
          <div>
            <span className="eyebrow reveal">Why Wessels</span>
            <h2 className="h2 reveal" data-delay="1" style={{ margin: '16px 0 6px' }}>
              Old-school graft. Done right, first time.
            </h2>
            <p className="lead reveal" data-delay="1">
              No call centres, no apprentices left to figure it out. You get a registered plumber, a tidy job site, and work that holds, backed in writing.
            </p>
            <div className="why-list">
              {whyItems.map((item, i) => (
                <div className="why-item reveal" data-delay={i + 1} key={item.title}>
                  <div className="why-item__ic"><Icon name={item.icon} /></div>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
