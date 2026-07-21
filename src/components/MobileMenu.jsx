import { PHONE_DISPLAY, PHONE_TEL } from '../data.js'

export default function MobileMenu({ open, onClose, linkPrefix = '' }) {
  return (
    <div className={`mobile-menu${open ? ' open' : ''}`} id="mobileMenu">
      <a href={`${linkPrefix}#services`} onClick={onClose}>Services</a>
      <a href={`${linkPrefix}#why`} onClick={onClose}>Why Us</a>
      <a href={`${linkPrefix}#projects`} onClick={onClose}>Projects</a>
      <a href={`${linkPrefix}#areas`} onClick={onClose}>Service Areas</a>
      <a href={`${linkPrefix}#faq`} onClick={onClose}>FAQ</a>
      <a href={PHONE_TEL} onClick={onClose}>Call {PHONE_DISPLAY}</a>
      <a href={`${linkPrefix}#quote`} className="btn btn-primary btn-block btn-lg" onClick={onClose}>
        Get A Free Quote
      </a>
    </div>
  )
}
