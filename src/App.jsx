import { useEffect, useState } from 'react'
import Nav from './components/Nav.jsx'
import MobileMenu from './components/MobileMenu.jsx'
import Hero from './components/Hero.jsx'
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
import ActionFloats from './components/ActionFloats.jsx'
import StickyBar from './components/StickyBar.jsx'
import Toast from './components/Toast.jsx'
import { useReveal } from './hooks/useReveal.js'
import { useToast } from './hooks/useToast.js'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { toast, showToast } = useToast()

  // Wire up the scroll-reveal observer once the whole tree is mounted.
  useReveal([])

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <Nav menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((o) => !o)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main id="top">
        <Hero onQuoteSubmitted={showToast} />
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
