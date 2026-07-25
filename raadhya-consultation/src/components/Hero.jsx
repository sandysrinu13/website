import React, { useEffect, useRef } from 'react'
import '../styles/Hero.css'

const Hero = ({ onBooking }) => {
  const heroRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20
      const y = (e.clientY / window.innerHeight - 0.5) * 20
      hero.style.setProperty('--px', `${x}px`)
      hero.style.setProperty('--py', `${y}px`)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section id="hero" className="hero" ref={heroRef}>
      {/* Animated Background */}
      <div className="hero__bg">
        <div className="hero__nebula hero__nebula--1"></div>
        <div className="hero__nebula hero__nebula--2"></div>
        <div className="hero__nebula hero__nebula--3"></div>
      </div>

      {/* Sacred Geometry */}
      <div className="hero__geometry">
        <div className="geo-ring geo-ring--1"></div>
        <div className="geo-ring geo-ring--2"></div>
        <div className="geo-ring geo-ring--3"></div>
        <div className="geo-ring geo-ring--4"></div>
        <div className="geo-center">
          <span className="geo-symbol">✦</span>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="hero__floats">
        {['ॐ', '☽', '✦', '◈', '⬡', '✧', '⊹'].map((sym, i) => (
          <span key={i} className={`float-symbol float-symbol--${i + 1}`}>{sym}</span>
        ))}
      </div>

      {/* Content */}
      <div className="hero__content container">
        <h1 className="hero__title">
          <span className="hero__title-main">Gollapudi Sandya</span>
          <span className="hero__title-sub">Vastu · Numerology · Astrology</span>
        </h1>

        <div className="hero__badge">
          <span className="hero__badge-dot"></span>
          Vastu Expert &amp; Numerologist — Gollapudi Sandya
        </div>

        <p className="hero__tagline">
          Align Your Space,{' '}
          <span className="hero__tagline-accent">Transform Your Life</span>
        </p>

        <p className="hero__desc">
          Complete Vastu correction without any demolition or construction changes.
          Scientific • Spiritual • Energy Balancing • 100% Practical &amp; Effective.
          Discover energy balance, health &amp; happiness, wealth &amp; prosperity through
          ancient Vedic wisdom.
        </p>

        <div className="hero__actions">
          <button className="btn-gold hero__btn-primary" onClick={onBooking}>
            <span>✦</span> Book Consultation
          </button>
          <button
            className="btn-outline hero__btn-secondary"
            onClick={() => document.getElementById('vastu')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Services
          </button>
        </div>

        {/* Stats */}
        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-value">1500+</span>
            <span className="hero__stat-label">Lives Transformed</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-value">15+</span>
            <span className="hero__stat-label">Years Experience</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-value">99%</span>
            <span className="hero__stat-label">Client Satisfaction</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-value">23+</span>
            <span className="hero__stat-label">Cities Served</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero__scroll">
        <div className="hero__scroll-line"></div>
        <span>Scroll</span>
      </div>
    </section>
  )
}

export default Hero
