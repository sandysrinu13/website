import React, { useEffect, useRef, useState } from 'react'
import '../styles/WhyChooseUs.css'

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

// Simple counter hook
const useCounter = (end, duration = 2000, active = false) => {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!active) return
    let start = 0
    const step = end / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= end) { setCount(end); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [active, end, duration])
  return count
}

const features = [
  {
    icon: '🎯',
    title: 'No Demolition Required',
    desc: 'All Vastu corrections are done without any demolition or construction changes — 100% safe, natural, and non-invasive.',
  },
  {
    icon: '📚',
    title: 'Ancient Vedic Wisdom',
    desc: 'Rooted in 5000+ year old Vedic sciences of Vastu Shastra, our knowledge base is deep, authentic, and time-tested.',
  },
  {
    icon: '🔬',
    title: '100% Scientific Approach',
    desc: 'Scientific energy balancing using 16 directional energies, 9 planets, 7 chakras, and geopathy correction methods.',
  },
  {
    icon: '💎',
    title: 'Powerful Vastu Remedies',
    desc: 'Energy Pyramids, Vastu Yantras, Crystal Solutions, Color Therapy, Light & Sound Therapy, and Reiki/Pranic Balancing.',
  },
  {
    icon: '✨',
    title: 'Positive Transformation',
    desc: 'Our clients achieve tangible results — Energy Balance, Health & Happiness, Wealth & Prosperity, Peace & Harmony.',
  },
  {
    icon: '🔒',
    title: 'Expert Consultation',
    desc: 'Led by Gollapudi Sandya — a certified Vastu Expert and Numerologist with 15+ years of transforming lives.',
  },
]

const stats = [
  { value: 1500, suffix: '+', label: 'Clients Served' },
  { value: 15,   suffix: '+', label: 'Years Experience' },
  { value: 99,   suffix: '%', label: 'Satisfaction Rate' },
  { value: 23,   suffix: '+', label: 'Cities Covered' },
]

const StatCounter = ({ value, suffix, label, active }) => {
  const count = useCounter(value, 2000, active)
  return (
    <div className="why__stat">
      <span className="why__stat-value">
        {count}{suffix}
      </span>
      <span className="why__stat-label">{label}</span>
    </div>
  )
}

const WhyChooseUs = () => {
  const [ref, inView] = useInView()

  return (
    <section id="why" className="why section-padding">
      <div className="container">
        <div className={`why__header text-center ${inView ? 'animate-in' : ''}`} ref={ref}>
          <span className="section-tag">Why Choose Us</span>
          <h2 className="section-title">Why Choose Gollapudi Sandya</h2>
          <div className="gold-divider"></div>
          <p className="section-subtitle">
            Certified Vastu Expert & Numerologist with a proven track record of transforming 1500+ lives across India.
          </p>
        </div>

        {/* Stats Row */}
        <div className={`why__stats ${inView ? 'animate-in' : ''}`}>
          {stats.map((s, i) => (
            <StatCounter key={i} {...s} active={inView} />
          ))}
        </div>

        {/* Feature Cards */}
        <div className="why__grid">
          {features.map((f, i) => (
            <div
              key={i}
              className={`why__card glass-card ${inView ? 'animate-in' : ''}`}
              style={{ animationDelay: `${0.15 + i * 0.1}s` }}
            >
              <div className="why__card-icon">
                <span>{f.icon}</span>
                <div className="why__card-icon-bg"></div>
              </div>
              <h3 className="why__card-title">{f.title}</h3>
              <p className="why__card-desc">{f.desc}</p>
              <div className="why__card-shine"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
