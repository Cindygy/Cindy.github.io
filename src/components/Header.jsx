import { NavLink } from 'react-router-dom'
import { NAV_LINKS } from '../utils/constants'
import '../styles/components/Header.css'

function Header() {
  return (
    <header className="site-header">
      <nav className="glass-nav" aria-label="主导航">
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
      </nav>
    </header>
  )
}

export default Header
