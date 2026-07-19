import Icon from './Icon.jsx'
import { steps } from '../data.js'

export default function HowItWorks() {
  return (
    <section className="section" data-screen-label="How It Works">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">How We Work</span>
          <h2 className="h2" style={{ marginTop: 16 }}>Three Steps. No Run-Around.</h2>
          <p className="lead">
            From the first call to the final fix — straight-talking, on time, and tidy when we leave.
          </p>
        </div>
        <div className="steps">
          {steps.map((s, i) => (
            <div className="step reveal" data-delay={i + 1} key={s.num}>
              <div className="step__num">{s.num}</div>
              <div className="step__ic"><Icon name={s.icon} /></div>
              <h4>{s.title}</h4>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
