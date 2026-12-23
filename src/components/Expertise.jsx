import { skills } from '../data/content.js'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { spotlight } from './spotlight.js'

export default function Expertise() {
  return (
    <section className="section" id="expertise">
      <div className="container">
        <SectionHeader index="04" label="Expertise">
          The <em>toolkit</em>.
        </SectionHeader>

        <div className="skills-grid">
          {skills.map((s, i) => (
            <Reveal key={s.group} className="card skill-card" delay={(i % 4) * 0.06} onPointerMove={spotlight}>
              <span className="skill-index">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.group}</h3>
              <ul className="pills">
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
