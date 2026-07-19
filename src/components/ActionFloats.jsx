import Icon from './Icon.jsx'
import { PHONE_TEL, WHATSAPP } from '../data.js'

export default function ActionFloats() {
  return (
    <div className="action-floats">
      <a href={PHONE_TEL} className="fab fab--call" aria-label="Call now">
        <Icon name="phone" strokeWidth="2" />
      </a>
      <a href={WHATSAPP} className="fab fab--wa" aria-label="Chat on WhatsApp">
        <Icon name="whatsapp" />
      </a>
    </div>
  )
}
