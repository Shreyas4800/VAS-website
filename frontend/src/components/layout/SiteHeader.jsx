import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { useAuth } from '../../context/useAuth.js'

const links = [
  { label: 'Products', to: '/products', hasMenu: true },
  { label: 'Applications', to: '/applications' },
  { label: 'Why VAS', to: '/about' },
]

function Wordmark() {
  return (
    <Link className="wordmark" to="/" aria-label="VAS Spectrometers home">
      <span className="wordmark-mark">VAS<span>®</span></span>
      <span className="wordmark-rule" />
      <span className="wordmark-sub">SPECTROMETERS</span>
    </Link>
  )
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, signOut, loading } = useAuth()

  function closeMenu() {
    setMenuOpen(false)
  }

  async function handleSignOut() {
    await signOut()
    closeMenu()
  }

  return (
    <>
      <div className="topline">
        <div className="shell mx-auto flex w-full max-w-[1280px] items-center justify-between px-5 md:px-8">
          <span><i className="live-dot" /> PRECISION FOR WHAT COMES NEXT</span>
          <Link to="/contact">Talk to an OES specialist <ArrowUpRight size={13} /></Link>
        </div>
      </div>
      <header className="site-header">
        <div className="shell nav-wrap mx-auto flex w-full max-w-[1280px] items-center justify-between px-5 md:px-8">
          <Wordmark />
          <button className="mobile-menu-button" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} onClick={closeMenu}>
                {link.label}{link.hasMenu && <ChevronDown size={14} />}
              </NavLink>
            ))}
            <NavLink to="/about" onClick={closeMenu}>Our story</NavLink>
            {user && <NavLink className="nav-user" to={user.role === 'admin' ? '/admin' : '/account/saved'} onClick={closeMenu}>{user.role === 'admin' ? 'Admin' : 'My instruments'}</NavLink>}
            {!user && !loading && <NavLink className="nav-user" to="/login" onClick={closeMenu}>Sign in</NavLink>}
            {user && <button className="nav-logout" type="button" onClick={handleSignOut}>Sign out</button>}
            <NavLink className="nav-cta" to="/contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={15} /></NavLink>
          </nav>
        </div>
      </header>
    </>
  )
}
