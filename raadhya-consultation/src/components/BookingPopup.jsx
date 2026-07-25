import React, { useState, useEffect } from 'react'
import '../styles/BookingPopup.css'

const BookingPopup = ({ onClose }) => {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    name: '', phone: '', email: '', service: '', date: '', time: '', notes: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleNext = () => setStep(2)
  const handleBack = () => setStep(1)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    await new Promise(r => setTimeout(r, 1500))
    setSending(false)
    setSubmitted(true)
  }

  const services = [
    'Home Vastu', 'Office Vastu', 'Commercial Vastu', 'Plot Analysis',
    'Energy Balancing', 'Name Numerology', 'Business Numerology',
    'Birth Date Analysis', 'Career Guidance', 'Relationship Compatibility'
  ]

  const times = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM',
    '05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM'
  ]

  return (
    <div className="popup-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="popup-modal glass-card">
        {/* Header */}
        <div className="popup-header">
          <div className="popup-header-icon">✦</div>
          <div>
            <h2 className="popup-title">Book a Consultancy</h2>
            <p className="popup-subtitle">Schedule your personalized session</p>
          </div>
          <button className="popup-close" onClick={onClose} aria-label="Close">×</button>
        </div>

        {submitted ? (
          <div className="popup-success">
            <div className="popup-success-icon">🌟</div>
            <h3>Booking Confirmed!</h3>
            <p>Thank you, <strong>{form.name}</strong>! We'll confirm your appointment via WhatsApp and email within 2 hours.</p>
            <button className="btn-gold" onClick={onClose}>Done</button>
          </div>
        ) : (
          <>
            {/* Steps Indicator */}
            <div className="popup-steps">
              <div className={`popup-step ${step >= 1 ? 'popup-step--active' : ''}`}>
                <span>1</span> Your Details
              </div>
              <div className="popup-step-line"></div>
              <div className={`popup-step ${step >= 2 ? 'popup-step--active' : ''}`}>
                <span>2</span> Schedule
              </div>
            </div>

            <form className="popup-form" onSubmit={handleSubmit}>
              {step === 1 && (
                <div className="popup-step-content">
                  <div className="popup-field">
                    <label>Full Name *</label>
                    <input name="name" type="text" placeholder="Your Full Name"
                      value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="popup-row">
                    <div className="popup-field">
                      <label>Phone *</label>
                      <input name="phone" type="tel" placeholder="+91 XXXXXXXXXX"
                        value={form.phone} onChange={handleChange} required />
                    </div>
                    <div className="popup-field">
                      <label>Email *</label>
                      <input name="email" type="email" placeholder="your@email.com"
                        value={form.email} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="popup-field">
                    <label>Service Required *</label>
                    <select name="service" value={form.service} onChange={handleChange} required>
                      <option value="">Select a Service</option>
                      {services.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <button
                    type="button"
                    className="btn-gold popup-next"
                    onClick={handleNext}
                    disabled={!form.name || !form.phone || !form.email || !form.service}
                  >
                    Next: Schedule →
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="popup-step-content">
                  <div className="popup-row">
                    <div className="popup-field">
                      <label>Preferred Date *</label>
                      <input name="date" type="date"
                        min={new Date().toISOString().split('T')[0]}
                        value={form.date} onChange={handleChange} required />
                    </div>
                    <div className="popup-field">
                      <label>Preferred Time *</label>
                      <select name="time" value={form.time} onChange={handleChange} required>
                        <option value="">Select Time</option>
                        {times.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="popup-field">
                    <label>Additional Notes</label>
                    <textarea name="notes" rows={3}
                      placeholder="Share any specific concerns or requirements..."
                      value={form.notes} onChange={handleChange} />
                  </div>
                  <div className="popup-actions">
                    <button type="button" className="btn-outline popup-back" onClick={handleBack}>
                      ← Back
                    </button>
                    <button
                      type="submit"
                      className={`btn-gold popup-submit ${sending ? 'popup-submit--sending' : ''}`}
                      disabled={sending || !form.date || !form.time}
                    >
                      {sending ? (
                        <><span className="popup-spinner"></span> Booking...</>
                      ) : (
                        <>✦ Confirm Booking</>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export default BookingPopup
