import { NavLink, useLocation } from 'react-router-dom'
import ThemeSwitcher from './ThemeSwitcher'
import { SITE_NAME } from '../config/site'
import './Header.css'

function Header() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <header className={`site-header ${isHome ? 'site-header--home' : ''}`}>
      <div className="site-header-inner container">
        <NavLink
          to="/"
          className="site-logo"
          aria-hidden={isHome}
          tabIndex={isHome ? -1 : 0}
          style={isHome ? { visibility: 'hidden' } : undefined}
        >
          {SITE_NAME}
        </NavLink>

        <nav className="site-nav" aria-label="Main">
          <NavLink to="/" end className="site-nav-link">Home</NavLink>
          <NavLink to="/about" className="site-nav-link">About me</NavLink>
          <NavLink to="/work" className="site-nav-link">My work</NavLink>
          <NavLink to="/contact" className="site-nav-link">Contact me</NavLink>
          <ThemeSwitcher />
        </nav>
      </div>
    </header>
  )
}

export default Header
