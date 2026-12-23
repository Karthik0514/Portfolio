import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { profile } from '../data/content.js'
import Magnetic from './Magnetic.jsx'
import { ease } from './Reveal.jsx'

const BADGE = 'OPEN TO OPPORTUNITIES · AI / ML · FULL-STACK · '

export default function Hero({ ready }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const state = ready ? 'show' : 'hidden'
  const rise = (delay) => ({
    variants: { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } },
    initial: 'hidden',
    animate: state,
    transition: { duration: 1.2, ease, delay },
  })
  const line = (delay) => ({
    variants: { hidden: { y: '110%' }, show: { y: '0%' } },
    initial: 'hidden',
    animate: state,
    transition: { duration: 1.3, ease, delay },
  })

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="aurora" aria-hidden="true">
        <span className="aurora-a" />
        <span className="aurora-b" />
        <span className="aurora-c" />
      </div>
      <div className="hero-grid-lines" aria-hidden="true" />

      <motion.div className="container hero-inner" style={{ y: copyY, opacity: fade }}>
        <div className="hero-top">
          <motion.p className="status" {...rise(0.15)}>
            <span className="status-dot" aria-hidden="true" />
            Available for full-time roles &amp; collaborations
          </motion.p>
          <motion.p className="hero-index" {...rise(0.2)}>
            Portfolio <span>— {new Date().getFullYear()}</span>
          </motion.p>
        </div>

        <div className="hero-main">
          <div className="hero-copy">
            <h1 className="hero-title">
              <span className="line-mask">
                <motion.span className="line" {...line(0.2)}>
                  {profile.firstName.split(' ')[0]}
                </motion.span>
              </span>
              <span className="line-mask">
                <motion.span className="line" {...line(0.3)}>
                  {profile.firstName.split(' ').slice(1).join(' ')}
                </motion.span>
              </span>
              <span className="line-mask">
                <motion.span className="line line--serif" {...line(0.42)}>
                  {profile.lastName}
                </motion.span>
              </span>
            </h1>

            <div className="hero-sub">
              <motion.p className="hero-role" {...rise(0.65)}>
                {profile.role}
              </motion.p>
              <motion.p className="hero-intro" {...rise(0.75)}>
                {profile.intro}
              </motion.p>
              <motion.div className="hero-cta" {...rise(0.85)}>
                <Magnetic>
                  <a href="#work" className="btn btn--accent">
                    View selected work
                    <span className="btn-icon" aria-hidden="true">↓</span>
                  </a>
                </Magnetic>
                <Magnetic>
                  <a href={profile.resume} className="btn btn--ghost" target="_blank" rel="noopener">
                    Download résumé
                  </a>
                </Magnetic>
              </motion.div>
            </div>
          </div>

          <motion.figure
            className="portrait"
            variants={{
              hidden: { opacity: 0, clipPath: 'inset(100% 0% 0% 0% round 999px 999px 28px 28px)' },
              show: { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 999px 999px 28px 28px)' },
            }}
            initial="hidden"
            animate={state}
            transition={{ duration: 1.6, ease, delay: 0.35 }}
          >
            <div className="portrait-arch">
              <motion.img
                src={profile.portrait}
                alt={`Portrait of ${profile.firstName} ${profile.lastName}`}
                style={{ y: imgY }}
              />
            </div>
          </motion.figure>

          <motion.div
            className="badge"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
            transition={{ duration: 1, ease, delay: 1.1 }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 120 120" className="badge-ring">
              <defs>
                <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text>
                <textPath href="#badge-circle">{BADGE}</textPath>
              </text>
            </svg>
            <span className="badge-star">✦</span>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="container hero-facts-wrap"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1.2, ease, delay: 1.05 }}
      >
        <div className="hero-facts">
          {profile.facts.map((f) => (
            <div key={f.label} className="fact">
              <span className="fact-label">{f.label}</span>
              <span className="fact-value">{f.value}</span>
            </div>
          ))}
          <a href="#about" className="scroll-cue" aria-label="Scroll to About">
            <span>Scroll</span>
            <span className="scroll-cue-line" aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </section>
  )
}
