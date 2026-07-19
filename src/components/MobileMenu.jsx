import { PHONE_DISPLAY, PHONE_TEL } from '../data.js'

export default function MobileMenu({ open, onClose }) {
  return (
    <div className={`mobile-menu${open ? ' open' : ''}`} id="mobileMenu">
      <a href="#services" onClick={onClose}>Services</a>
      <a href="#why" onClick={onClose}>Why Us</a>
      <a href="#projects" onClick={onClose}>Projects</a>
      <a href="#areas" onClick={onClose}>Service Areas</a>
      <a href="#faq" onClick={onClose}>FAQ</a>
      <a href={PHONE_TEL} onClick={onClose}>Call {PHONE_DISPLAY}</a>
      <a href="#quote" className="btn btn-primary btn-block btn-lg" onClick={onClose}>
        Get A Free Quote
      </a>
    </div>
  )
}
