import React, { useEffect, useRef, useState } from 'react'
import '../styles/About.css'

const useInView = (threshold = 0.2) => {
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

const cards = [
  {
    icon: '🏛️',
    title: 'Who We Are',
    desc: 'Gollapudi Sandya Vastu and Numerology is a premier spiritual advisory practice led by Vastu Expert & Numerologist Gollapudi Sandya, dedicated to transforming lives.',
  },
  {
    icon: '🏡',
    title: 'Vastu Expertise',
    desc: 'Complete Vastu correction without any demolition or construction changes — energy balance, health & happiness, wealth & prosperity, peace & harmony.',
  },
  {
    icon: '🔢',
    title: 'Numerology Mastery',
    desc: 'Our numerology insights decode the vibrational energy of numbers to guide your personal growth, relationships, career, and business decisions.',
  },
  {
    icon: '💎',
    title: 'Gemstone Guidance',
    desc: 'Personalized gemstone recommendations for better life & success based on your birth chart, planetary positions, and energy requirements.',
  },
  {
    icon: '🤝',
    title: 'Trusted Expertise',
    desc: 'With 1500+ satisfied clients, Gollapudi Sandya brings years of expertise in Vastu Shastra, Numerology, and spiritual sciences.',
  },
  {
    icon: '🔒',
    title: 'Confidential & Ethical',
    desc: 'Your privacy is sacred. All consultations are held in complete confidence with the highest professional and ethical standards.',
  },
]

const About = () => {
  const [ref, inView] = useInView()

  return (
    <section id="about" className="about section-padding">
      <div className="container">
        <div className={`about__header text-center ${inView ? 'animate-in' : ''}`} ref={ref}>
          <span className="section-tag">About Us</span>
          <h2 className="section-title">Ancient Wisdom, Modern Clarity</h2>
          <div className="gold-divider"></div>
          <p className="section-subtitle">
            We bridge the timeless science of Vastu and Numerology with contemporary life to unlock your fullest potential — led by Vastu Expert & Numerologist Gollapudi Sandya.
          </p>
        </div>

        <div className="about__grid">
          {cards.map((card, i) => (
            <div
              key={i}
              className={`about__card glass-card ${inView ? 'animate-in' : ''}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="about__card-icon">{card.icon}</div>
              <h3 className="about__card-title">{card.title}</h3>
              <p className="about__card-desc">{card.desc}</p>
              <div className="about__card-glow"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
