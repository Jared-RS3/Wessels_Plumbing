import Icon from './Icon.jsx'
import {
  footerServices,
  footerCompany,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP,
} from '../data.js'

export default function Footer() {
  return (
    <footer className="footer" data-screen-label="Footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <a href="#top" className="brand">
              <span className="brand__mark"><Icon name="drop" strokeWidth="2" /></span>
              <span>Wessels Plumbing</span>
            </a>
            <p className="footer__about">
              On the tools since 2020, serving Cape Town, the Eastern Cape and East London. Burst pipes, geysers, drains, renovations and COC certificates — done properly, day or night.
            </p>
            <div className="footer__social">
              <a href="#" aria-label="Facebook"><Icon name="facebook" /></a>
              <a href="#" aria-label="Instagram"><Icon name="instagram" /></a>
              <a href={WHATSAPP} aria-label="WhatsApp"><Icon name="whatsapp" /></a>
            </div>
          </div>

          <div>
            <h5>Services</h5>
            <div className="footer__links">
              {footerServices.map((s) => (
                <a href="#services" key={s}>{s}</a>
              ))}
            </div>
          </div>

          <div>
            <h5>Company</h5>
            <div className="footer__links">
              {footerCompany.map((c) => (
                <a href={c.href} key={c.label}>{c.label}</a>
              ))}
            </div>
          </div>

          <div>
            <h5>Contact</h5>
            <ul className="footer__contact">
              <li>
                <Icon name="phone" strokeWidth="2" />
                <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
              </li>
              <li>
                <Icon name="mail" strokeWidth="2" />
                <a href="mailto:wesselsplumbing@gmail.com">wesselsplumbing@gmail.com</a>
              </li>
              <li>
                <Icon name="clock" strokeWidth="2" />
                <span>Mon–Sun · 24/7 Emergency Cover</span>
              </li>
              <li>
                <Icon name="pin" strokeWidth="2" />
                <span>Cape Town, Eastern Cape &amp; East London</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2026 Wessels Plumbing. All rights reserved. · PIRB &amp; IOPSA Registered.</span>
          <div className="legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#quote">Get a Quote</a>
          </div>
        </div>
      </div>
      <div className="footer__wordmark" aria-hidden="true">Wessels</div>
    </footer>
  )
}
