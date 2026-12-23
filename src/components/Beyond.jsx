import { beyond } from '../data/content.js'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { spotlight } from './spotlight.js'

export default function Beyond() {
  return (
    <section className="section" id="beyond">
      <div className="container">
        <SectionHeader index="06" label="Beyond Code">
          Beyond the <em>code</em>.
        </SectionHeader>

        <div className="roles">
          {beyond.roles.map((r, i) => (
            <Reveal key={r.title} className="card role" delay={i * 0.08} onPointerMove={spotlight}>
              <span className="label">0{i + 1}</span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="gallery">
          {beyond.pursuits.map((p, i) => (
            <Reveal as="figure" key={p.title} className="gallery-item" delay={i * 0.1}>
              <img src={p.image} alt={p.title} loading="lazy" />
              <figcaption>
                <span className="gallery-title">{p.title}</span>
                <span className="gallery-caption">{p.caption}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
