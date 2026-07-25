import React from 'react'
import '../styles/LoadingScreen.css'

const LoadingScreen = ({ loading }) => {
  return (
    <div className={`loading-screen ${!loading ? 'hidden' : ''}`}>
      <div className="loading-sacred">
        <div className="loading-ring ring-1"></div>
        <div className="loading-ring ring-2"></div>
        <div className="loading-ring ring-3"></div>
        <div className="loading-center">
          <span className="loading-symbol">ॐ</span>
        </div>
      </div>
      <div className="loading-logo">Gollapudi Sandya</div>
      <div className="loading-tagline">Vastu · Numerology · Astrology</div>
      <div className="loading-bar">
        <div className="loading-bar-fill"></div>
      </div>
    </div>
  )
}

export default LoadingScreen
