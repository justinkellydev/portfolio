import FadeIn from '../components/FadeIn'
import SectionHeader from '../components/SectionHeader'
import { STACK } from '../data'

export default function Stack() {
  return (
    <section id="stack" className="section" aria-labelledby="stack-title">
      <SectionHeader index="03" eyebrow="Tools" title="Skills & Stack" id="stack-title" />
      <FadeIn delay={0.1}>
        <div className="stack">
          {STACK.map((group) => (
            <div key={group.category} className="stack__group">
              <h3 className="label">{group.category}</h3>
              <ul className="stack__items">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  )
}
