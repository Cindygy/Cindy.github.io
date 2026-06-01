import { FOOTER_LINKS, SITE_NAME } from '../utils/constants'
import '../styles/components/Footer.css'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__curve" aria-hidden="true" />
      <div className="site-footer__inner page-container">
        <div className="site-footer__left">
          <div className="site-footer__brand headline-md">{SITE_NAME}</div>
          <p className="site-footer__copy body-md">
            © 2024 {SITE_NAME}. Crafted for AI Healthcare.
          </p>
        </div>
        <div className="site-footer__links">
          {FOOTER_LINKS.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer
