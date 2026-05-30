import React, { useCallback, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import SplashCursor from './components/SplashCursor'
import LoadingScreen from './components/LoadingScreen'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import './styles/App.css'

const LOADING_KEY = 'cindy-visited'

function AppRoutes() {
  const location = useLocation()

  return (
    <main key={location.pathname} className="app-main page-enter">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </main>
  )
}

function App() {
  const [showLoading, setShowLoading] = useState(
    () => sessionStorage.getItem(LOADING_KEY) !== 'true',
  )

  const handleLoadingComplete = useCallback(() => {
    sessionStorage.setItem(LOADING_KEY, 'true')
    setShowLoading(false)
  }, [])

  return (
    <Router>
      <SplashCursor
        DENSITY_DISSIPATION={3.5}
        VELOCITY_DISSIPATION={2}
        PRESSURE={0.1}
        CURL={3}
        SPLAT_RADIUS={0.2}
        SPLAT_FORCE={6000}
        COLOR_UPDATE_SPEED={10}
        SHADING
        RAINBOW_MODE={false}
        COLOR="#A855F7"
      />

      {showLoading ? (
        <LoadingScreen onComplete={handleLoadingComplete} />
      ) : (
        <div className="app-shell">
          <Header />
          <AppRoutes />
          <Footer />
        </div>
      )}
    </Router>
  )
}

export default App
