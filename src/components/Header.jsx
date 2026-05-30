import { NavLink } from 'react-router-dom'
import Icon from './Icon'
import { NAV_LINKS, SITE_NAME } from '../utils/constants'
import '../styles/components/Header.css'

function Header() {
  return (
    <nav className="glass-nav" aria-label="主导航">
      <NavLink to="/" className="glass-nav__brand text-brand">
        {SITE_NAME}
      </NavLink>

      <div className="glass-nav__links">
        {NAV_LINKS.map(({ path, label }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              `glass-nav__link${isActive ? ' glass-nav__link--active' : ''}`
            }
          >
            {label}
          </NavLink>
        ))}
      </div>

      <NavLink to="/contact" className="glass-nav__account" aria-label="联系我">
        <Icon name="account_circle" className="glass-nav__account-icon" size={32} />
      </NavLink>
    </nav>
  )
}

export default Header
