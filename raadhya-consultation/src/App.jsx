import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import VastuSection from './components/VastuSection'
import NumerologySection from './components/NumerologySection'
import WhyChooseUs from './components/WhyChooseUs'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import WhatsAppButton from './components/WhatsAppButton'
import ScrollToTop from './components/ScrollToTop'
import BookingPopup from './components/BookingPopup'
import ParticleCanvas from './components/ParticleCanvas'

function App() {
  const [loading, setLoading] = useState(true)
  const [theme, setTheme] = useState('dark')
  const [showBooking, setShowBooking] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  return (
    <>
      <LoadingScreen loading={loading} />
      {!loading && (
        <>
          <ParticleCanvas />
          <Navbar
            theme={theme}
            toggleTheme={toggleTheme}
            onBooking={() => setShowBooking(true)}
          />
          <main>
            <Hero onBooking={() => setShowBooking(true)} />
            <About />
            <VastuSection />
            <NumerologySection />
            <WhyChooseUs />
            <Testimonials />
            <Contact />
          </main>
          <Footer onBooking={() => setShowBooking(true)} />
          <WhatsAppButton />
          <ScrollToTop />
          {showBooking && <BookingPopup onClose={() => setShowBooking(false)} />}
        </>
      )}
    </>
  )
}

export default App
