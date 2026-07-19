import { useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { faqs } from '../data.js'

function FaqItem({ item, open, onToggle }) {
  const answerRef = useRef(null)
  // Concrete max-height so the CSS height transition has something to animate.
  const maxHeight = open && answerRef.current ? `${answerRef.current.scrollHeight}px` : null

  return (
    <div className={`faq reveal${open ? ' open' : ''}`}>
      <button className="faq__q" aria-expanded={open} onClick={onToggle}>
        <span>{item.q}</span>
        <span className="faq__icon"><Icon name="plus" /></span>
      </button>
      <div className="faq__a" ref={answerRef} style={{ maxHeight }}>
        <div className="faq__a-inner">{item.a}</div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(-1)

  return (
    <section className="section" id="faq" style={{ background: 'var(--paper-2)' }} data-screen-label="FAQ">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Good To Know</span>
          <h2 className="h2" style={{ marginTop: 16 }}>Questions, Answered Straight</h2>
          <p className="lead">The things people ask before they book us.</p>
        </div>
        <div className="faq-wrap" id="faqWrap">
          {faqs.map((f, i) => (
            <FaqItem
              key={f.q}
              item={f}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
