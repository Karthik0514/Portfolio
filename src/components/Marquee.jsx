export default function Marquee({ items, reverse = false }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div className={`marquee-track ${reverse ? 'is-reverse' : ''}`}>
        {[0, 1].map((k) => (
          <div className="marquee-group" key={k}>
            {items.map((it, i) => (
              <span className="marquee-item" key={i}>
                <span className={i % 2 ? 'mq-serif' : 'mq-sans'}>{it}</span>
                <span className="mq-star">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
