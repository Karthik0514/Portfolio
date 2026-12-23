import { profile } from '../data/content.js'
import Magnetic from './Magnetic.jsx'
import Reveal from './Reveal.jsx'

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="aurora aurora--soft" aria-hidden="true">
        <span className="aurora-a" />
        <span className="aurora-b" />
      </div>
      <div className="container contact-inner">
        <Reveal className="eyebrow">
          <span className="eyebrow-index">07</span>
          <span className="eyebrow-rule" aria-hidden="true" />
          <span>Contact</span>
        </Reveal>

        <Reveal as="h2" className="contact-title" delay={0.08}>
          Let's create something <em>remarkable</em>.
        </Reveal>

        <div className="contact-row">
          <Reveal as="p" className="contact-sub" delay={0.16}>
            Have an idea, an opportunity, or simply want to say hello? My inbox is always open, and I usually reply
            within a day.
          </Reveal>

          <Reveal delay={0.24}>
            <Magnetic strength={0.4}>
              <a href={`mailto:${profile.email}`} className="orb">
                <span>Say hello</span>
                <span aria-hidden="true">↗</span>
              </a>
            </Magnetic>
          </Reveal>
        </div>

        <Reveal className="contact-links" delay={0.3}>
          <a href={`mailto:${profile.email}`} className="contact-email">
            {profile.email}
          </a>
          <div className="contact-pills">
            <a href={profile.phoneHref}>{profile.phone}</a>
            {profile.socials
              .filter((s) => s.label !== 'Email')
              .map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener">
                  {s.label} ↗
                </a>
              ))}
            <a href={profile.resume} target="_blank" rel="noopener">
              Résumé ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
