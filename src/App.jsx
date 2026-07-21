import { useEffect, useState } from 'react'
import Nav from './components/Nav.jsx'
import MobileMenu from './components/MobileMenu.jsx'
import Hero from './components/Hero.jsx'
import Owner from './components/Owner.jsx'
import Services from './components/Services.jsx'
import WhyUs from './components/WhyUs.jsx'
import Projects from './components/Projects.jsx'
import Emergency from './components/Emergency.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Testimonials from './components/Testimonials.jsx'
import ServiceAreas from './components/ServiceAreas.jsx'
import FAQ from './components/FAQ.jsx'
import FinalCTA from './components/FinalCTA.jsx'
import Footer from './components/Footer.jsx'
import PrivacyPolicy from './components/PrivacyPolicy.jsx'
import ActionFloats from './components/ActionFloats.jsx'
import StickyBar from './components/StickyBar.jsx'
import Toast from './components/Toast.jsx'
import { useReveal } from './hooks/useReveal.js'
import { useToast } from './hooks/useToast.js'
import { useSeo } from './hooks/useSeo.js'

/* Standalone pages live at their own path. Netlify rewrites every unknown
   path to index.html (see netlify.toml), and Vite's dev server does the same,
   so we can branch on the pathname without pulling in a router. Links to
   these pages are plain anchors and trigger a normal page load. */
function currentPath() {
  return window.location.pathname.replace(/\/+$/, '') || '/'
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { toast, showToast } = useToast()
  const path = currentPath()

  // Wire up the scroll-reveal observer once the whole tree is mounted.
  useReveal([path])

  /* Keeps <head> in step with the page being rendered. The build already bakes
     the correct tags into each HTML file, so this is belt-and-braces for
     anything that reads the head after JavaScript has run. */
  useSeo(path)

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  if (path === '/privacy-policy') {
    return (
      <>
        <Nav menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((o) => !o)} linkPrefix="/" solid />
        <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} linkPrefix="/" />
        <PrivacyPolicy />
        <Footer linkPrefix="/" />
      </>
    )
  }

  return (
    <>
      <Nav menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((o) => !o)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main id="top">
        <Hero onQuoteSubmitted={showToast} />
        <Owner />
        <Services />
        <WhyUs />
        <Projects />
        <Emergency />
        <HowItWorks />
        <Testimonials />
        <ServiceAreas />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
      <ActionFloats />
      <StickyBar />
      <Toast toast={toast} />
    </>
  )
}
