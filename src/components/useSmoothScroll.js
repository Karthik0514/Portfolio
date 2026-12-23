import { useEffect } from 'react'
import Lenis from 'lenis'

// Inertial smooth scrolling (skipped for reduced-motion users) and smooth in-page anchors.
export default function useSmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lenis = reduce ? null : new Lenis({ duration: 1.15, smoothWheel: true })
    window.__lenis = lenis

    let id
    if (lenis) {
      const raf = (t) => {
        lenis.raf(t)
        id = requestAnimationFrame(raf)
      }
      id = requestAnimationFrame(raf)
    }

    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const hash = a.getAttribute('href')
      const target = hash === '#top' ? 0 : document.querySelector(hash)
      if (target === null) return
      e.preventDefault()
      if (lenis) lenis.scrollTo(target, { offset: 0 })
      else if (target === 0) window.scrollTo({ top: 0 })
      else target.scrollIntoView()
    }
    document.addEventListener('click', onClick)

    return () => {
      cancelAnimationFrame(id)
      lenis?.destroy()
      window.__lenis = null
      document.removeEventListener('click', onClick)
    }
  }, [])
}
