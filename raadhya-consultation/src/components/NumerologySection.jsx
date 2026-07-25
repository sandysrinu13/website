import React, { useEffect, useRef, useState } from 'react'
import '../styles/NumerologySection.css'

const useInView = (threshold = 0.15) => {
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

const services = [
  {
    icon: '📱', number: '1',
    title: 'Mobile Numerology',
    desc: 'Your mobile number carries powerful daily vibrations. Get the most lucky and compatible number for wealth, health, and success.',
  },
  {
    icon: '💎', number: '2',
    title: 'Gemstone Suggestion',
    desc: 'Personalized gemstone recommendations based on your birth chart and planetary positions for better life & success.',
  },
  {
    icon: '✍️', number: '3',
    title: 'Name Numerology',
    desc: 'Discover if your name vibrates with your life path number and receive corrections for optimal success frequency.',
  },
  {
    icon: '📈', number: '4',
    title: 'Business Numerology',
    desc: 'Ensure your business name, registration date, and contact numbers resonate with prosperity vibrations for maximum growth.',
  },
  {
    icon: '🎂', number: '5',
    title: 'Birth Date Analysis',
    desc: 'Unlock the cosmic blueprint encoded in your birth date — your life purpose, talents, career direction, and destiny.',
  },
  {
    icon: '💑', number: '6',
    title: 'Relationship Compatibility',
    desc: 'Evaluate the vibrational compatibility between individuals for romantic, business, or family relationships using numerology.',
  },
]

const NumerologySection = () => {
  const [ref, inView] = useInView()
  const numbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9']

  return (
    <section id="numerology" className="numerology section-padding">
      {/* Floating Numbers Background */}
      <div className="numerology__bg-numbers" aria-hidden="true">
        {numbers.map((n, i) => (
          <span key={i} className={`bg-number bg-number--${i + 1}`}>{n}</span>
        ))}
      </div>

      <div className="container">
        <div className={`numerology__header text-center ${inView ? 'animate-in' : ''}`} ref={ref}>
          <span className="section-tag">Numerology</span>
          <h2 className="section-title">Decode Your Cosmic Numbers</h2>
          <div className="gold-divider"></div>
          <p className="section-subtitle">
            Numbers are the universal language of the cosmos. Discover what yours reveal about your destiny.
          </p>
        </div>

        <div className="numerology__grid">
          {services.map((svc, i) => (
            <div
              key={i}
              className={`numerology__card glass-card ${inView ? 'animate-in' : ''}`}
              style={{ animationDelay: `${0.1 + i * 0.1}s` }}
            >
              <div className="numerology__card-accent">{svc.number}</div>
              <div className="numerology__icon-wrap">
                <span className="numerology__icon">{svc.icon}</span>
                <div className="numerology__icon-ring"></div>
              </div>
              <h3 className="numerology__card-title">{svc.title}</h3>
              <p className="numerology__card-desc">{svc.desc}</p>
              <button className="numerology__card-btn">
                <span className="btn-dot"></span> Explore
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default NumerologySection
