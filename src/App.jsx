import React, { useCallback, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import SplashCursor from './components/SplashCursor'
import LoadingScreen from './components/LoadingScreen'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import './styles/App.css'

const LOADING_KEY = 'geyang-visited'

const routerBasename =
  import.meta.env.BASE_URL === '/' ? undefined : import.meta.env.BASE_URL.replace(/\/$/, '')

function AppRoutes() {
  const location = useLocation()

  return (
    <main key={location.pathname} className="app-main page-enter">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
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
    <Router basename={routerBasename}>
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
        COLOR="#FF2D78"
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
