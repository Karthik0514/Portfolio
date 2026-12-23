import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data/content.js'

const curtain = [0.76, 0, 0.24, 1]

export default function Loader({ onDone }) {
  const [n, setN] = useState(0)

  useEffect(() => {
    const start = performance.now()
    const duration = 1500
    let raf
    let timer
    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration)
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else timer = setTimeout(onDone, 300)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
    }
  }, [onDone])

  return (
    <motion.div
      className="loader"
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 1.1, ease: curtain }}
      aria-hidden="true"
    >
      <motion.div
        className="loader-name"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <span>{profile.firstName}</span> <em>{profile.lastName}</em>
      </motion.div>
      <div className="loader-foot">
        <span className="loader-label">Portfolio — {new Date().getFullYear()}</span>
        <span className="loader-count">{String(n).padStart(3, '0')}</span>
      </div>
      <div className="loader-bar">
        <span style={{ transform: `scaleX(${n / 100})` }} />
      </div>
    </motion.div>
  )
}
