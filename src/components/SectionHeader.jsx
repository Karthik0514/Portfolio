import Reveal from './Reveal.jsx'

export default function SectionHeader({ index, label, children, aside }) {
  return (
    <header className="section-header">
      <div>
        <Reveal className="eyebrow">
          <span className="eyebrow-index">{index}</span>
          <span className="eyebrow-rule" aria-hidden="true" />
          <span>{label}</span>
        </Reveal>
        <Reveal as="h2" className="section-title" delay={0.08}>
          {children}
        </Reveal>
      </div>
      {aside && (
        <Reveal as="p" className="section-aside" delay={0.16}>
          {aside}
        </Reveal>
      )}
    </header>
  )
}
