import FadeIn from '../components/FadeIn'
import SectionHeader from '../components/SectionHeader'
import { PROJECTS, TAG_COLORS, SITE } from '../data'

function ProjectCard({ project }) {
  const meta = [project.org, project.year].filter(Boolean).join(' · ')
  return (
    <article className="card">
      <p className="label">{meta}</p>
      <h3 className="card__title">{project.name}</h3>
      <p className="card__desc">{project.desc}</p>
      <ul className="tags" aria-label="Technologies">
        {project.tags.map((tag) => (
          <li key={tag} className="tag" style={{ '--tag': TAG_COLORS[tag] || '#a3a3a3' }}>{tag}</li>
        ))}
      </ul>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <SectionHeader
        index="02"
        eyebrow="Work"
        title="Selected Projects"
        id="projects-title"
        intro="Professional work across medical device, quality, CRM, and ERP systems. The code is proprietary, so each card covers the problem and the outcome."
      />
      <FadeIn delay={0.1}>
        <div className="cards">
          {PROJECTS.map((p) => <ProjectCard key={p.name} project={p} />)}
        </div>
      </FadeIn>
      <p className="projects__more">
        <a href={SITE.github} className="text-link" target="_blank" rel="noopener noreferrer">
          More on GitHub <span aria-hidden="true">↗</span>
        </a>
      </p>
    </section>
  )
}
