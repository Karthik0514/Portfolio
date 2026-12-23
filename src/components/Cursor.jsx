import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [hover, setHover] = useState(false)
  const [hidden, setHidden] = useState(true)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 550, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 550, damping: 40, mass: 0.4 })

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    setEnabled(true)
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setHidden(false)
    }
    const over = (e) => setHover(!!e.target.closest('a, button, [data-cursor]'))
    const leave = () => setHidden(true)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [x, y])

  if (!enabled) return null
  return (
    <>
      <motion.div
        className={`cursor-ring ${hover ? 'is-hover' : ''} ${hidden ? 'is-hidden' : ''}`}
        style={{ x: sx, y: sy }}
        aria-hidden="true"
      />
      <motion.div className={`cursor-dot ${hidden ? 'is-hidden' : ''}`} style={{ x, y }} aria-hidden="true" />
    </>
  )
}
