import React, { useState, useEffect, useRef } from 'react'
import '../styles/Contact.css'

// ─── EmailJS Config ───────────────────────────────────────────────
// 1. Go to https://www.emailjs.com and create a FREE account
// 2. Add a Gmail service → copy your SERVICE_ID below
// 3. Create an Email Template → copy your TEMPLATE_ID below
// 4. Go to Account → API Keys → copy your PUBLIC_KEY below
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID'   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'  // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'   // e.g. 'aBcDeFgHiJkLmNoP'
// ─────────────────────────────────────────────────────────────────

const useInView = (threshold = 0.1) => {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); obs.disconnect() }
    }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, inView]
}

// Load EmailJS script once
const loadEmailJS = () =>
  new Promise((resolve) => {
    if (window.emailjs) return resolve()
    const s = document.createElement('script')
    s.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js'
    s.onload = () => { window.emailjs.init(EMAILJS_PUBLIC_KEY); resolve() }
    document.head.appendChild(s)
  })

const Contact = () => {
  const [ref, inView] = useInView()
  const [form, setForm] = useState({
    name: '', phone: '', email: '', service: '', message: ''
  })
  const [status, setStatus] = useState('') // '' | 'sending' | 'success' | 'error'

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      await loadEmailJS()

      // Template variables — match these in your EmailJS template
      const templateParams = {
        to_email:    'raadhyaconsultancy@gmail.com',
        from_name:   form.name,
        from_phone:  form.phone,
        from_email:  form.email,
        service:     form.service,
        message:     form.message || '(No message provided)',
        sent_at:     new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      }

      await window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)

      setStatus('success')
      setForm({ name: '', phone: '', email: '', service: '', message: '' })
      setTimeout(() => setStatus(''), 6000)
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
      setTimeout(() => setStatus(''), 6000)
    }
  }

  const contactInfo = [
    { icon: '📞', label: 'Phone',     value: '+91 9133655513',               href: 'tel:+919133655513' },
    { icon: '📞', label: 'Phone 2',   value: '+91 9515263264',               href: 'tel:+919515263264' },
    { icon: '💬', label: 'WhatsApp',  value: '+91 9133655513',               href: 'https://wa.me/919133655513' },
    { icon: '✉️', label: 'Email',     value: 'raadhyaconsultancy@gmail.com', href: 'mailto:raadhyaconsultancy@gmail.com' },
    { icon: '📍', label: 'Address',   value: 'H no 14-2-179/2/22, Gyan Bagh Colony, Goshamahal, Nampally, Hyderabad, Telangana 500012', href: null },
    { icon: '🕐', label: 'Hours',     value: 'Monday – Saturday: 10:00 AM – 5:30 PM', href: null },
  ]

  const services = [
    'Home Vastu', 'Office Vastu', 'Commercial Vastu', 'Plot Analysis',
    'Energy Balancing', 'Name Numerology', 'Business Numerology',
    'Birth Date Analysis', 'Career Guidance', 'Relationship Compatibility',
    'Other'
  ]

  return (
    <section id="contact" className="contact section-padding">
      <div className="container">
        <div className={`contact__header text-center ${inView ? 'animate-in' : ''}`} ref={ref}>
          <span className="section-tag">Contact Us</span>
          <h2 className="section-title">Begin Your Transformation</h2>
          <div className="gold-divider"></div>
          <p className="section-subtitle">
            Reach out to us and take the first step towards a harmonious, prosperous life.
          </p>
        </div>

        <div className="contact__body">
          {/* Info Panel */}
          <div className={`contact__info ${inView ? 'animate-in' : ''}`}>
            <h3 className="contact__info-title">Get In Touch</h3>
            <p className="contact__info-text">
              Our experts are available to guide you through your spiritual journey. Every consultation is confidential and personalized.
            </p>

            <div className="contact__info-list">
              {contactInfo.map((item, i) => (
                <div key={i} className="contact__info-item">
                  <div className="contact__info-icon">{item.icon}</div>
                  <div className="contact__info-content">
                    <span className="contact__info-label">{item.label}</span>
                    {item.href ? (
                      <a href={item.href} className="contact__info-value contact__info-link">
                        {item.value}
                      </a>
                    ) : (
                      <span className="contact__info-value">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Media */}
            <div className="contact__socials">
              <span className="contact__socials-label">Follow Us</span>
              <div className="contact__socials-row">
                <a
                  href="https://www.instagram.com/gollapudi_sandhya_?igsh=MTA4ZmNlbWY1NXRiMg=="
                  className="contact__social-btn contact__social-btn--insta"
                  target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                  Instagram
                </a>
                <a
                  href="https://www.facebook.com/share/18pkfKCr8a/"
                  className="contact__social-btn contact__social-btn--fb"
                  target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  Facebook
                </a>
                <a
                  href="https://maps.app.goo.gl/nZo18wz7EnhLTMcP9"
                  className="contact__social-btn contact__social-btn--maps"
                  target="_blank" rel="noopener noreferrer" aria-label="Google Maps"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  Directions
                </a>
                <a
                  href="https://youtube.com/@golapodisandhya6979"
                  className="contact__social-btn contact__social-btn--yt"
                  target="_blank" rel="noopener noreferrer" aria-label="YouTube"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                    <path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
                  </svg>
                  YouTube
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="contact__map">
              <iframe
                src="https://maps.google.com/maps?q=H+no+14-2-179%2F2%2F22+Gyan+Bagh+Colony+Goshamahal+Nampally+Hyderabad+Telangana+500012&output=embed"
                width="100%"
                height="220"
                style={{ border: 0, borderRadius: '16px', display: 'block' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Gollapudi Sandya Vastu and Numerology Location"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`contact__form-wrap glass-card ${inView ? 'animate-in' : ''}`}
               style={{ animationDelay: '0.2s' }}>
            <h3 className="contact__form-title">Send a Message</h3>
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="contact__form-row">
                <div className="contact__field">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    id="name" name="name" type="text"
                    placeholder="Your Full Name"
                    value={form.name} onChange={handleChange} required
                  />
                </div>
                <div className="contact__field">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    id="phone" name="phone" type="tel"
                    placeholder="+91 9XXXXXXXXX"
                    value={form.phone} onChange={handleChange} required
                  />
                </div>
              </div>

              <div className="contact__field">
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email" name="email" type="email"
                  placeholder="your@email.com"
                  value={form.email} onChange={handleChange} required
                />
              </div>

              <div className="contact__field">
                <label htmlFor="service">Service Required *</label>
                <select
                  id="service" name="service"
                  value={form.service} onChange={handleChange} required
                >
                  <option value="">Select a Service</option>
                  {services.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="contact__field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message" name="message"
                  placeholder="Tell us about your requirements..."
                  rows={5}
                  value={form.message} onChange={handleChange}
                />
              </div>

              {/* Status Messages */}
              {status === 'success' && (
                <div className="contact__alert contact__alert--success">
                  ✅ Message sent! We'll contact you within 24 hours.
                </div>
              )}
              {status === 'error' && (
                <div className="contact__alert contact__alert--error">
                  ❌ Something went wrong. Please call us directly at +91 9133655513 or +91 9515263264.
                </div>
              )}

              <button
                type="submit"
                className={`contact__submit btn-gold ${status === 'sending' ? 'contact__submit--sending' : ''}`}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <><span className="contact__spinner"></span> Sending...</>
                ) : (
                  <>✦ Send Message</>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
