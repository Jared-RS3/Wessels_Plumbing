import Icon from './Icon.jsx'
import {
  COMPANY,
  footerServices,
  footerCompany,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP,
  EMAIL,
} from '../data.js'

export default function Footer({ linkPrefix = '' }) {
  return (
    <footer className="footer" data-screen-label="Footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <a href={`${linkPrefix}#top`} className="brand">
              <span className="brand__mark"><Icon name="drop" strokeWidth="2" /></span>
              <span>Wessels Plumbing</span>
            </a>
            <p className="footer__about">
              On the tools since 2020, serving Cape Town, the Eastern Cape and East London. Burst pipes, geysers, drains, renovations and COC certificates, done properly, day or night.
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
                <a href={`${linkPrefix}#services`} key={s}>{s}</a>
              ))}
            </div>
          </div>

          <div>
            <h5>Company</h5>
            <div className="footer__links">
              {footerCompany.map((c) => (
                <a href={`${linkPrefix}${c.href}`} key={c.label}>{c.label}</a>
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
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <Icon name="clock" strokeWidth="2" />
                <span>Mon to Sun · 24/7 Emergency Cover</span>
              </li>
              <li>
                <Icon name="pin" strokeWidth="2" />
                <span>Cape Town, Eastern Cape &amp; East London</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2026 {COMPANY.legalName}. All rights reserved. · City Of Cape Town Registered.</span>
          <div className="footer__legal">
            <a href="/privacy-policy">Privacy Policy</a>
            <a href={`${linkPrefix}#quote`}>Get a Quote</a>
          </div>
        </div>
      </div>
      <div className="footer__wordmark" aria-hidden="true">Wessels</div>
    </footer>
  )
}
