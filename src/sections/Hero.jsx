import { SITE } from '../data'

export default function Hero() {
  return (
    <section id="about" className="hero" aria-labelledby="hero-name">
      <p className="eyebrow hero__in" style={{ '--d': '0.1s' }}>
        {SITE.role} · CurveBeam AI
      </p>
      <h1 id="hero-name" className="hero__name hero__in" style={{ '--d': '0.25s' }}>
        Justin<br />Kelly
      </h1>
      <p className="hero__lede hero__in" style={{ '--d': '0.4s' }}>
        I write Python software for CT imaging systems and build the tools that keep a
        regulated medical device company running: acquisition features, quality workflows,
        and CRM and ERP automation.
      </p>
      <ul className="hero__facts label hero__in" style={{ '--d': '0.5s' }}>
        <li>4 years experience</li>
        <li>Python &amp; JavaScript</li>
        <li>Medical device software</li>
      </ul>
      <div className="hero__actions hero__in" style={{ '--d': '0.6s' }}>
        <a href="#projects" className="btn btn--primary">View my work</a>
        <a href="#contact" className="btn btn--ghost">Get in touch</a>
      </div>
      <div className="hero__deco" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} style={{ width: `${60 - i * 5}px` }} />
        ))}
      </div>
    </section>
  )
}
