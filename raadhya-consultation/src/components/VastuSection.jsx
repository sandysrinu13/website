import React, { useEffect, useRef, useState } from 'react'
import '../styles/VastuSection.css'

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
    icon: '🏠',
    title: 'Residential Vastu',
    desc: 'Complete Vastu analysis for homes — balancing directions, energy zones, and five elements for family harmony, health, and prosperity.',
    color: '#C9973A',
  },
  {
    icon: '🏙️',
    title: 'Flat & Villa Vastu',
    desc: 'Specialized Vastu consultation for flats, apartments, and villas to maximize positive energy flow without any structural changes.',
    color: '#9B30FF',
  },
  {
    icon: '🏭',
    title: 'Industrial Vastu',
    desc: 'Strategic energy alignment for factories and industrial units to improve production efficiency, worker wellbeing, and business growth.',
    color: '#C9973A',
  },
  {
    icon: '🔧',
    title: 'Factory Vastu',
    desc: 'Precise Vastu remedies for manufacturing units addressing directional imbalances, machinery placement, and energy optimization.',
    color: '#9B30FF',
  },
  {
    icon: '🏬',
    title: 'Commercial Vastu',
    desc: 'Comprehensive energy correction for shops, offices, and commercial establishments to maximize footfall, sales, and success.',
    color: '#C9973A',
  },
  {
    icon: '⚡',
    title: 'Energy Balancing',
    desc: 'Non-structural Vastu remedies using Energy Pyramids, Vastu Yantras, Crystal Solutions, Color Therapy, and Natural Remedies.',
    color: '#9B30FF',
  },
]

const VastuSection = () => {
  const [ref, inView] = useInView()

  return (
    <section id="vastu" className="vastu section-padding">
      {/* Decorative Background */}
      <div className="vastu__bg">
        <div className="vastu__circle vastu__circle--1"></div>
        <div className="vastu__circle vastu__circle--2"></div>
      </div>

      <div className="container">
        <div className={`vastu__header text-center ${inView ? 'animate-in' : ''}`} ref={ref}>
          <span className="section-tag">Vastu Shastra</span>
          <h2 className="section-title">Harmonize Your Sacred Spaces</h2>
          <div className="gold-divider"></div>
          <p className="section-subtitle">
            Complete Vastu correction done without demolition and any construction — Scientific, Spiritual, Energy Balancing, 100% Practical & Effective.
          </p>
        </div>

        <div className="vastu__grid">
          {services.map((svc, i) => (
            <div
              key={i}
              className={`vastu__card glass-card ${inView ? 'animate-in' : ''}`}
              style={{ animationDelay: `${0.1 + i * 0.1}s`, '--accent': svc.color }}
            >
              <div className="vastu__card-top">
                <div className="vastu__icon-wrap">
                  <span className="vastu__icon">{svc.icon}</span>
                </div>
                <div className="vastu__card-number">0{i + 1}</div>
              </div>
              <h3 className="vastu__card-title">{svc.title}</h3>
              <p className="vastu__card-desc">{svc.desc}</p>
              <button className="vastu__card-btn">
                Learn More <span>→</span>
              </button>
              <div className="vastu__card-border"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default VastuSection
