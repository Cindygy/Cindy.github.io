import { useEffect } from 'react'

export function useClayCardReveal(selector = '.clay-card') {
  useEffect(() => {
    const cards = document.querySelectorAll(selector)
    if (!cards.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('clay-card--visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 },
    )

    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [selector])
}
