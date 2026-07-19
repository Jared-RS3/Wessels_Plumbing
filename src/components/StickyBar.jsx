import Icon from './Icon.jsx'
import { PHONE_TEL, WHATSAPP } from '../data.js'

export default function StickyBar() {
  return (
    <div className="sticky-bar">
      <a href={PHONE_TEL}>
        <Icon name="phone" strokeWidth="2" /> Call Now
      </a>
      <a href={WHATSAPP}>
        <Icon name="whatsapp" /> WhatsApp
      </a>
    </div>
  )
}
