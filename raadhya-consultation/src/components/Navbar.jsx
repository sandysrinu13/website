import React, { useState, useEffect } from 'react'
import '../styles/Navbar.css'

const Navbar = ({ theme, toggleTheme, onBooking }) => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const navLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'Vastu', id: 'vastu' },
    { label: 'Numerology', id: 'numerology' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ]

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__container">
        {/* Logo */}
        <div className="navbar__logo" onClick={() => scrollTo('hero')}>
          <div className="navbar__logo-icon">ॐ</div>
          <div className="navbar__logo-text">
            <span className="navbar__logo-name">Gollapudi Sandya</span>
            <span className="navbar__logo-sub">Vastu · Numerology · Astrology</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          {navLinks.map(link => (
            <li key={link.id}>
              <button className="navbar__link" onClick={() => scrollTo(link.id)}>
                {link.label}
              </button>
            </li>
          ))}
          <li className="navbar__cta-mobile">
            <button className="btn-gold" onClick={() => { onBooking(); setMenuOpen(false) }}>
              Book Consultation
            </button>
          </li>
        </ul>

        {/* Right Controls */}
        <div className="navbar__controls">
          <button className="navbar__theme-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button className="btn-gold navbar__cta" onClick={onBooking}>
            Book Consultation
          </button>
          <button
            className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
            onClick={() => setMenuOpen(m => !m)}
            aria-label="Toggle menu"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
