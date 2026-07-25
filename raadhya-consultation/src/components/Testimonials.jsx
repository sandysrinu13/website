import React, { useState, useEffect, useRef } from 'react'
import '../styles/Testimonials.css'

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

const testimonials = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai, Maharashtra',
    avatar: '🌸',
    rating: 5,
    role: 'Entrepreneur',
    review: 'Gollapudi Sandya Vastu and Numerology completely transformed my home and business. After the Vastu corrections, I noticed a remarkable improvement in harmony, and my business revenue increased significantly within months.',
  },
  {
    name: 'Rajesh Patel',
    location: 'Ahmedabad, Gujarat',
    avatar: '⭐',
    rating: 5,
    role: 'Business Owner',
    review: 'The numerology analysis was incredibly accurate. My business name change based on their guidance brought a wave of new clients and opportunities. Truly a life-changing experience.',
  },
  {
    name: 'Sunita Agarwal',
    location: 'Delhi, NCR',
    avatar: '🌺',
    rating: 5,
    role: 'Homemaker',
    review: 'We were facing constant health issues and financial struggles. After the comprehensive home Vastu Consultancy, the entire atmosphere of our house changed. Our family\'s health improved and positive changes followed.',
  },
  {
    name: 'Vikram Menon',
    location: 'Bangalore, Karnataka',
    avatar: '💫',
    rating: 5,
    role: 'IT Professional',
    review: 'I was skeptical at first, but the birth date analysis was eerily accurate. The career guidance helped me make the right move at the right time. I got my dream job within 3 months of the Consultancy.',
  },
  {
    name: 'Ananya Reddy',
    location: 'Hyderabad, Telangana',
    avatar: '🌟',
    rating: 5,
    role: 'Teacher',
    review: 'The office Vastu Consultancy for my coaching institute was phenomenal. Student enrollment doubled, and the overall atmosphere became so positive and productive. Highly recommend!',
  },
  {
    name: 'Karan Malhotra',
    location: 'Chandigarh, Punjab',
    avatar: '✨',
    rating: 5,
    role: 'Architect',
    review: 'As an architect, I was fascinated by the depth of Vastu knowledge. The plot analysis was meticulous and the recommendations were practical. My clients are very happy with the results.',
  },
]

const StarRating = ({ count }) => (
  <div className="stars">
    {Array.from({ length: count }).map((_, i) => (
      <span key={i} className="star">★</span>
    ))}
  </div>
)

const Testimonials = () => {
  const [ref, inView] = useInView()
  const [active, setActive] = useState(0)
  const [animating, setAnimating] = useState(false)

  const goTo = (idx) => {
    if (animating || idx === active) return
    setAnimating(true)
    setTimeout(() => {
      setActive(idx)
      setAnimating(false)
    }, 300)
  }

  const prev = () => goTo(active === 0 ? testimonials.length - 1 : active - 1)
  const next = () => goTo(active === testimonials.length - 1 ? 0 : active + 1)

  // Auto-advance
  useEffect(() => {
    if (!inView) return
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [inView, active])

  return (
    <section id="testimonials" className="testimonials section-padding">
      <div className="container">
        <div className={`testimonials__header text-center ${inView ? 'animate-in' : ''}`} ref={ref}>
          <span className="section-tag">Testimonials</span>
          <h2 className="section-title">Voices of Transformation</h2>
          <div className="gold-divider"></div>
          <p className="section-subtitle">
            Real stories from real people whose lives were transformed through our Consultancys.
          </p>
        </div>

        <div className={`testimonials__carousel ${inView ? 'animate-in' : ''}`}>
          {/* Main Card */}
          <div className={`testimonials__main ${animating ? 'testimonials__main--exit' : ''}`}>
            <div className="testimonials__quote-icon">"</div>
            <p className="testimonials__review">
              {testimonials[active].review}
            </p>
            <div className="testimonials__client">
              <div className="testimonials__avatar">
                {testimonials[active].avatar}
              </div>
              <div className="testimonials__info">
                <h4 className="testimonials__name">{testimonials[active].name}</h4>
                <span className="testimonials__role">{testimonials[active].role}</span>
                <span className="testimonials__location">📍 {testimonials[active].location}</span>
              </div>
              <div className="testimonials__rating">
                <StarRating count={testimonials[active].rating} />
                <span className="testimonials__rating-text">5.0</span>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="testimonials__controls">
            <button className="testimonials__btn" onClick={prev} aria-label="Previous">
              ←
            </button>
            <div className="testimonials__dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`testimonials__dot ${i === active ? 'testimonials__dot--active' : ''}`}
                  onClick={() => goTo(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button className="testimonials__btn" onClick={next} aria-label="Next">
              →
            </button>
          </div>

          {/* Thumbnail Row */}
          <div className="testimonials__thumbnails">
            {testimonials.map((t, i) => (
              <button
                key={i}
                className={`testimonials__thumb ${i === active ? 'testimonials__thumb--active' : ''}`}
                onClick={() => goTo(i)}
              >
                <span className="testimonials__thumb-avatar">{t.avatar}</span>
                <span className="testimonials__thumb-name">{t.name.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
