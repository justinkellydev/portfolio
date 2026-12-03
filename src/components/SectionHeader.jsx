import FadeIn from './FadeIn'

export default function SectionHeader({ index, eyebrow, title, intro, id }) {
  return (
    <FadeIn className="section__header">
      <p className="eyebrow">{index} / {eyebrow}</p>
      <h2 className="section__title" id={id}>{title}</h2>
      {intro && <p className="section__intro">{intro}</p>}
    </FadeIn>
  )
}
