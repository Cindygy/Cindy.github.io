import { SITE_NAME } from '../utils/constants'
import '../styles/components/Footer.css'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner page-container">
        <div className="site-footer__brand headline-md">{SITE_NAME}</div>
        <p className="site-footer__copy body-md">
          © 2024 {SITE_NAME}. Built with High-Fidelity Claymorphism.
        </p>
        <div className="site-footer__links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
