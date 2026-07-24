import { useEffect, useRef } from 'react'
import Icon from './Icon.jsx'
import QuoteForm from './QuoteForm.jsx'

const trustPoints = [
  'Qualified Plumbers',
  'Same-Day Response',
  'Workmanship Guaranteed',
  'COC Certified',
]

export default function Hero({ onQuoteSubmitted }) {
  const bgRef = useRef(null)

  // Parallax — drift the hero photo on scroll, honouring reduced-motion.
  useEffect(() => {
    const bg = bgRef.current
    if (!bg) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight)
        bg.style.transform = `translate3d(0,${y * 0.18}px,0) scale(1.06)`
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className="hero" data-screen-label="Hero">
      <div className="hero__bg" ref={bgRef} id="heroBg">
        {/* The largest element on screen, so it is the Largest Contentful Paint
            the Core Web Vitals score is measured against. Eager + high priority
            tells the browser to start it before the rest of the page. */}
        <img
          className="photo"
          src="/uploads/timur-shakerzianov-wzIjLL4KB-4-unsplash.webp"
          alt="Wessels Plumbing plumber working on a pipe repair"
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="hero__overlay" />
      <div className="hero__stripe" />
      <div className="container">
        <div className="hero__inner">
          <div className="hero__main">
            <span className="hero__badge reveal in">
              <span className="tag">EST. 2023</span> Cape Town, Eastern Cape &amp; East London · 6 years on the tools
            </span>
            <h1 className="display reveal in text-balance" data-delay="1">
              Burst pipes.<br />Blocked drains.<br /><span className="u">Sorted fast.</span>
            </h1>
            <p className="hero__sub reveal in text-pretty" data-delay="2">
              Cape Town's round the clock plumbers. Real tradesmen, fully stocked vans, and a price agreed before we lift a spanner day or night.
            </p>
            <div className="hero__trust reveal in" data-delay="4">
              {trustPoints.map((t) => (
                <span key={t}>
                  <span className="check"><Icon name="check" strokeWidth="3" /></span> {t}
                </span>
              ))}
            </div>
            {/* <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener"
              className="fb-badge reveal in"
              data-delay="5"
            >
              <span className="fb-badge__logo">
                <Icon name="facebookRound" />
              </span>
              <span className="fb-badge__body">
                <span className="fb-badge__top">
                  <b>5.0</b>
                  <span className="fb-badge__stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Icon key={i} name="star" />
                    ))}
                  </span>
                </span>
                <span className="fb-badge__sub">Rated on Facebook · 120+ reviews</span>
              </span>
            </a> */}
          </div>
          <div className="hero__form reveal in" data-delay="2">
            <span className="ec"><span className="dot" /> Request Service &amp; Quote</span>
            <span className="lbl">Tell us what's wrong and we'll call you back, fast</span>
            <QuoteForm onSubmitted={onQuoteSubmitted} />
          </div>
        </div>
      </div>
    </section>
  )
}
