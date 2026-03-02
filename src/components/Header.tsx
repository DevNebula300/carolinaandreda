import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Header() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handler, { passive: true })
    handler()
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <>
      <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
        <div className="header__inner">
          {/* Logo */}
          <Link to="/" className="header__logo" aria-label="Home">
            <span className="header__logo-wordmark">
              LOVE CELEBRATION<br />INSIDE A LUCID DREAM
            </span>
            <img
              src="/danysof4.png"
              alt=""
              className="header__monogram"
              aria-hidden
            />
          </Link>

          {/* Desktop nav */}
          <nav className="header__nav" aria-label="Main navigation">
            <Link
              to="/"
              className={`header__nav-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              home
            </Link>
            <Link
              to="/mood-board"
              className={`header__nav-link ${location.pathname === '/mood-board' ? 'active' : ''}`}
            >
              mood board
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className={`header__hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Mobile nav overlay */}
      {menuOpen && (
        <div className="mobile-nav" onClick={() => setMenuOpen(false)}>
          <nav className="mobile-nav__links" onClick={e => e.stopPropagation()}>
            <Link to="/" className="mobile-nav__link">home</Link>
            <Link to="/mood-board" className="mobile-nav__link">mood board</Link>
          </nav>
        </div>
      )}
    </>
  )
}
