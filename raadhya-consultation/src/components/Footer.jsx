import React from 'react'
import '../styles/Footer.css'

const Footer = ({ onBooking }) => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const quickLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'About Us', id: 'about' },
    { label: 'Vastu Consultancy', id: 'vastu' },
    { label: 'Numerology', id: 'numerology' },
    { label: 'Why Choose Us', id: 'why' },
    { label: 'Testimonials', id: 'testimonials' },
    { label: 'Contact Us', id: 'contact' },
  ]

  const services = [
    'Home Vastu', 'Office Vastu', 'Commercial Vastu',
    'Plot Analysis', 'Name Numerology', 'Business Numerology',
    'Birth Date Analysis', 'Career Guidance', 'Relationship Compatibility',
  ]

  const socials = [
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/gollapudi_sandhya_?igsh=MTA4ZmNlbWY1NXRiMg==',
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
        </svg>
      )
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/share/18pkfKCr8a/',
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      )
    },
    {
      label: 'YouTube',
      href: 'https://youtube.com/@golapodisandhya6979',
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
          <path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
        </svg>
      )
    },
  ]

  return (
    <footer className="footer">
      {/* CTA Banner */}
      <div className="footer__cta-banner">
        <div className="container">
          <div className="footer__cta-content">
            <div className="footer__cta-text">
              <h3>Ready to Transform Your Life?</h3>
              <p>Book a consultation with Gollapudi Sandya today and align yourself with cosmic prosperity.</p>
            </div>
            <div className="footer__cta-actions">
              <button className="btn-gold" onClick={onBooking}>
                ✦ Book Consultation
              </button>
              <a
                href="https://wa.me/919133655513"
                className="footer__wa-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                💬 WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer__main">
        <div className="container">
          <div className="footer__grid">
            {/* Brand */}
            <div className="footer__brand">
              <div className="footer__logo">
                <div className="footer__logo-icon">ॐ</div>
                <div className="footer__logo-text">
                  <span className="footer__logo-name">Gollapudi Sandya</span>
                  <span className="footer__logo-sub">Vastu & Numerology</span>
                </div>
              </div>
              <p className="footer__tagline">
                "Align Your Space, Transform Your Life"
              </p>
              <p className="footer__desc">
                Complete Vastu correction without demolition or construction. Led by Gollapudi Sandya — Vastu Expert &amp; Numerologist.
              </p>
              <div className="footer__socials">
                {socials.map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    className="footer__social-btn"
                    aria-label={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={s.label}
                  >
                    {s.svg}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer__col">
              <h4 className="footer__col-title">Quick Links</h4>
              <ul className="footer__links">
                {quickLinks.map(link => (
                  <li key={link.id}>
                    <button onClick={() => scrollTo(link.id)} className="footer__link">
                      <span className="footer__link-arrow">›</span> {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="footer__col">
              <h4 className="footer__col-title">Our Services</h4>
              <ul className="footer__links">
                {services.map(s => (
                  <li key={s}>
                    <span className="footer__link">
                      <span className="footer__link-arrow">›</span> {s}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="footer__col">
              <h4 className="footer__col-title">Contact Info</h4>
              <div className="footer__contact-list">
                <div className="footer__contact-item">
                  <span>📞</span>
                  <span>+91 9133655513</span>
                </div>
                <div className="footer__contact-item">
                  <span>📞</span>
                  <span>+91 9515263264</span>
                </div>
                <div className="footer__contact-item">
                  <span>💬</span>
                  <span>+91 9133655513 (WhatsApp)</span>
                </div>
                <div className="footer__contact-item">
                  <span>✉️</span>
                  <span>raadhyaconsultancy@gmail.com</span>
                </div>
                <div className="footer__contact-item">
                  <span>📍</span>
                  <span>H no 14-2-179/2/22, Gyan Bagh Colony, Goshamahal, Nampally, Hyderabad, Telangana 500012</span>
                </div>
                <div className="footer__contact-item">
                  <span>🕐</span>
                  <span>Mon – Sat: 10:00 AM – 5:30 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer__bottom">
        <div className="container">
          <div className="footer__bottom-inner">
            <p className="footer__copyright">
              © 2025 Gollapudi Sandya Vastu and Numerology. All Rights Reserved.
            </p>
            <div className="footer__bottom-links">
              <span className="footer__bottom-link">Privacy Policy</span>
              <span className="footer__bottom-sep">·</span>
              <span className="footer__bottom-link">Terms of Service</span>
              <span className="footer__bottom-sep">·</span>
              <span className="footer__bottom-link">Disclaimer</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
