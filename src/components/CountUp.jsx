import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'

// Animates the number inside strings like "05", "40+" or "#2".
export default function CountUp({ value }) {
  const match = value.match(/^(\D*)(\d+)(.*)$/)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView || !match) return
    const controls = animate(0, Number(match[2]), {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setN(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!match) return value
  return (
    <span ref={ref}>
      {match[1]}
      {String(n).padStart(match[2].length, '0')}
      {match[3]}
    </span>
  )
}
