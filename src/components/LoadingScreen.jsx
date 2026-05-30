import { useEffect, useRef, useState } from 'react'
import { LOADING_STATUSES, SITE_NAME } from '../utils/constants'
import '../styles/components/LoadingScreen.css'

function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [statusText, setStatusText] = useState('Initializing...')
  const completedRef = useRef(false)

  useEffect(() => {
    let current = 0
    let index = 0
    let timeoutId

    const tick = () => {
      if (completedRef.current) return

      current += Math.random() * 15
      if (current > 100) current = 100

      setProgress(current)

      if (current > (index + 1) * 20 && index < LOADING_STATUSES.length - 1) {
        index += 1
        setStatusText(LOADING_STATUSES[index])
      }

      if (current < 100) {
        const delay = current > 80 ? 800 : 400
        timeoutId = window.setTimeout(tick, delay)
      } else {
        setStatusText('Welcome to the Playground')
        completedRef.current = true
        window.setTimeout(() => {
          onComplete?.()
        }, 900)
      }
    }

    const startId = window.setTimeout(tick, 500)
    return () => {
      window.clearTimeout(startId)
      window.clearTimeout(timeoutId)
    }
  }, [onComplete])

  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <div className="loading-screen__blob loading-screen__blob--1" />
      <div className="loading-screen__blob loading-screen__blob--2" />
      <div className="loading-screen__blob loading-screen__blob--3" />

      <main className="loading-screen__main">
        <div className="loading-tv">
          <div className="loading-tv__knobs loading-tv__knobs--left">
            <div className="loading-tv__knob" />
            <div className="loading-tv__knob" />
          </div>

          <div className="loading-tv__screen">
            <div className="loading-tv__scanline" />
            <div className="loading-tv__content">
              <div className="loading-tv__title">{SITE_NAME.toUpperCase()}</div>
              <div className="loading-tv__bar-track">
                <div
                  className="loading-tv__bar-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="loading-tv__status">{statusText}</div>
            </div>
          </div>

          <div className="loading-tv__knobs loading-tv__knobs--right">
            <div className="loading-tv__knob-group">
              <div className="loading-tv__knob loading-tv__knob--large">
                <div className="loading-tv__knob-indicator" />
              </div>
              <span className="loading-tv__knob-label">VOL</span>
            </div>
            <div className="loading-tv__knob-group">
              <div className="loading-tv__knob loading-tv__knob--large">
                <div className="loading-tv__knob-indicator" />
              </div>
              <span className="loading-tv__knob-label">CH</span>
            </div>
          </div>

          <div className="loading-tv__speaker">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} />
            ))}
          </div>
        </div>

        <div className="loading-tv__stand">
          <div className="loading-tv__foot" />
          <div className="loading-tv__foot" />
        </div>

        <div className="loading-screen__caption">
          <p className="headline-md">Crafting Digital Clay...</p>
          <p className="body-md">Wait a second, things are getting squishy.</p>
        </div>
      </main>

      <footer className="loading-screen__footer">
        <span className="headline-md loading-screen__footer-brand">{SITE_NAME}</span>
        <span className="body-md loading-screen__footer-copy">
          © 2024 {SITE_NAME}. Built with High-Fidelity Claymorphism.
        </span>
      </footer>
    </div>
  )
}

export default LoadingScreen
