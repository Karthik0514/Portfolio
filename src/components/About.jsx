import { about } from '../data/content.js'
import CountUp from './CountUp.jsx'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { spotlight } from './spotlight.js'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeader index="01" label="About">
          Engineering with <em>intent</em>.
        </SectionHeader>

        <div className="about-grid">
          <Reveal as="p" className="statement">
            {about.statement}
          </Reveal>
          <div className="about-body">
            {about.paragraphs.map((p, i) => (
              <Reveal as="p" key={i} delay={0.06 * i}>
                {p}
              </Reveal>
            ))}
          </div>
        </div>

        <dl className="stats">
          {about.stats.map((s, i) => (
            <Reveal key={s.label} className="card stat" delay={0.08 * i} onPointerMove={spotlight}>
              <dt>{s.label}</dt>
              <dd>
                <CountUp value={s.value} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
