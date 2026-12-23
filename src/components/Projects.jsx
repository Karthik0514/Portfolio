import { projects } from '../data/content.js'
import Magnetic from './Magnetic.jsx'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { spotlight } from './spotlight.js'

export default function Projects() {
  return (
    <section className="section" id="work">
      <div className="container">
        <SectionHeader index="03" label="Selected Work" aside="Products, research and experiments across AI, computer vision and the web.">
          Selected <em>work</em>.
        </SectionHeader>

        <div className="bento">
          {projects.map((p, i) => (
            <Reveal
              as="article"
              key={p.title}
              className={`card project ${i === 2 ? 'project--wide' : 'project--lg'}`}
              delay={(i % 3) * 0.08}
              onPointerMove={spotlight}
            >
              <a href={p.href} target="_blank" rel="noopener" className="project-link">
                <span className="project-num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="project-top">
                  <span className="chip">{p.category}</span>
                  <span className="project-period">{p.period}</span>
                </div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.description}</p>
                {p.highlights.length > 0 && (
                  <ul className="highlights">
                    {p.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                <div className="project-foot">
                  <ul className="pills">
                    {p.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <span className="project-arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </span>
                </div>
                <span className="sr-only">View {p.title} on GitHub</span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="work-more">
          <Magnetic>
            <a href="https://github.com/Karthik0514" target="_blank" rel="noopener" className="btn btn--ghost">
              Explore more on GitHub <span className="btn-icon" aria-hidden="true">↗</span>
            </a>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  )
}
