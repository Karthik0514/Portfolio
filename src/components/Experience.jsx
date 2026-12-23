import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { experience } from '../data/content.js'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { spotlight } from './spotlight.js'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHeader index="02" label="Experience" aside="Internships and teams where I've shipped real products, end to end.">
          Where I've <em>built</em>.
        </SectionHeader>

        <div className="timeline" ref={ref}>
          <div className="timeline-rail" aria-hidden="true">
            <motion.span style={{ scaleY: fill }} />
          </div>
          <ol>
            {experience.map((x) => (
              <Reveal as="li" key={x.role + x.org} className="timeline-item">
                <span className="timeline-dot" aria-hidden="true" />
                <article className="card xp-card" onPointerMove={spotlight}>
                  <header className="xp-head">
                    <div>
                      <h3>{x.role}</h3>
                      <p className="xp-org">{x.org}</p>
                    </div>
                    <span className="chip">{x.period}</span>
                  </header>
                  <p className="xp-summary">{x.summary}</p>
                  {x.highlights.length > 0 && (
                    <ul className="highlights">
                      {x.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  )}
                  <ul className="pills">
                    {x.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
