import FadeIn from '../components/FadeIn'
import SectionHeader from '../components/SectionHeader'
import { EXPERIENCE, EDUCATION } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <SectionHeader index="01" eyebrow="Career" title="Experience" id="experience-title" />

      <ol className="timeline">
        {EXPERIENCE.map((job) => (
          <FadeIn as="li" key={job.company} className="job">
            <div className="job__meta">
              <span className="job__span">{job.span}</span>
              <span className="label">{job.location}</span>
            </div>
            <div>
              <h3 className="job__company">{job.company}</h3>
              <ul className="job__roles">
                {job.roles.map((r) => (
                  <li key={r.title}>
                    <span className="job__role">{r.title}</span>
                    <span className="job__dates">{r.dates}</span>
                  </li>
                ))}
              </ul>
              <ul className="job__highlights">
                {job.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            </div>
          </FadeIn>
        ))}
      </ol>

      <FadeIn className="education">
        <div className="job__meta">
          <span className="job__span">{EDUCATION.year}</span>
          <span className="label">Education</span>
        </div>
        <div>
          <h3 className="education__degree">{EDUCATION.degree}</h3>
          <p className="education__school">{EDUCATION.school}</p>
          <ul className="education__notes">
            {EDUCATION.notes.map((n) => <li key={n}>{n}</li>)}
          </ul>
        </div>
      </FadeIn>
    </section>
  )
}
