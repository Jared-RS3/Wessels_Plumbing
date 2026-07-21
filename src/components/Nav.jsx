import Icon from './Icon.jsx'
import { useScrolledNav } from '../hooks/useScrolledNav.js'
import { navLinks, PHONE_DISPLAY, PHONE_TEL } from '../data.js'

/* `linkPrefix` is "/" on standalone pages (e.g. the privacy policy) so the
   in-page anchors point back at the home page instead of dead-ending.
   `solid` forces the dark bar on pages that open on a light background —
   the transparent state only reads against the dark hero. */
export default function Nav({ menuOpen, onToggleMenu, linkPrefix = '', solid = false }) {
  const scrolled = useScrolledNav()

  return (
    <header className={`nav${scrolled || solid ? ' scrolled' : ''}`} id="nav">
      <div className="container nav__inner">
        <a href={`${linkPrefix}#top`} className="brand" aria-label="Wessels Plumbing home">
          <span className="brand__mark">
            <Icon name="drop" strokeWidth="2" />
          </span>
          <span>
            Wessels Plumbing<small>On the tools since 2020</small>
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {navLinks.map((l) => (
            <a key={l.href} href={`${linkPrefix}${l.href}`}>{l.label}</a>
          ))}
        </nav>

        <div className="nav__cta">
          <a href={PHONE_TEL} className="nav__phone">
            <Icon name="phone" strokeWidth="2" />
            {PHONE_DISPLAY}
          </a>
          <button
            className="nav__burger"
            id="burger"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={onToggleMenu}
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
