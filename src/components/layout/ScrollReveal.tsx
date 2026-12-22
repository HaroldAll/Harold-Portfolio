
import { useEffect } from 'react'

function ScrollReveal() {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(
      'main > section',
    )

    const cards = document.querySelectorAll<HTMLElement>(
      'main > section .grid > *',
    )

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px',
      },
    )

    sections.forEach((section) => {
      section.classList.add('reveal-section')
      observer.observe(section)
    })

    cards.forEach((card) => {
      const siblings = Array.from(card.parentElement?.children ?? [])
      const index = siblings.indexOf(card)

      card.style.setProperty(
        '--reveal-delay',
        `${Math.min(index, 5) * 110}ms`,
      )

      card.classList.add('reveal-card')
      observer.observe(card)
    })

    return () => {
      observer.disconnect()

      sections.forEach((section) => {
        section.classList.remove('reveal-section', 'is-visible')
      })

      cards.forEach((card) => {
        card.classList.remove('reveal-card', 'is-visible')
        card.style.removeProperty('--reveal-delay')
      })
    }
  }, [])

  return null
}

export default ScrollReveal
