import Icon from './Icon.jsx'
import { areas } from '../data.js'

export default function ServiceAreas() {
  return (
    <section className="section" id="areas" data-screen-label="Service Areas">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Where We Work</span>
          <h2 className="h2" style={{ marginTop: 16 }}>Areas We Cover</h2>
          <p className="lead">
            From Cape Town through to the Eastern Cape and East London — we cover a wide stretch and travel to the job.
          </p>
        </div>
        <div className="areas-grid" id="areasGrid">
          {areas.map((a, i) => (
            <div className="area reveal" data-delay={(i % 4) + 1} key={a.name}>
              <span className="area__pin"><Icon name="pin" /></span>
              <span>
                <b>{a.name}</b>
                <span>{a.note}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
