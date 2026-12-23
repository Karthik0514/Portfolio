import { education, recognition } from '../data/content.js'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { spotlight } from './spotlight.js'

export default function Recognition() {
  const f = recognition.feature
  return (
    <section className="section" id="recognition">
      <div className="container">
        <SectionHeader index="05" label="Education & Recognition">
          Milestones &amp; <em>merit</em>.
        </SectionHeader>

        <div className="recog-grid">
          <Reveal className="card award" onPointerMove={spotlight}>
            <div className="award-img">
              <img src={f.image} alt={`${f.title}, ${f.event}`} loading="lazy" />
              <span className="award-badge">
                <b>2nd</b>
                <small>of 30+ teams</small>
              </span>
            </div>
            <div className="award-body">
              <span className="chip">{f.date}</span>
              <h3>{f.title}</h3>
              <p className="award-event">{f.event}</p>
              <p>{f.description}</p>
            </div>
          </Reveal>

          <div className="recog-side">
            <Reveal className="card edu" delay={0.08} onPointerMove={spotlight}>
              <span className="label">Education</span>
              <h3>{education.degree}</h3>
              <p>{education.school}</p>
              <div className="edu-meta">
                <span>{education.period}</span>
                <span>{education.location}</span>
              </div>
            </Reveal>
            <Reveal className="card certs" delay={0.16} onPointerMove={spotlight}>
              <span className="label">Certifications</span>
              <ul>
                {recognition.certifications.map((c) => (
                  <li key={c.title}>
                    <span>{c.title}</span>
                    <span className="cert-year">{c.year}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
