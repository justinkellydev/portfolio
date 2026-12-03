import { useState, useEffect } from 'react'
import Nav from './components/Nav'
import Hero from './sections/Hero'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Stack from './sections/Stack'
import Contact from './sections/Contact'
import { NAV_LINKS, SITE } from './data'

// Highlights the nav link for whichever section crosses the middle of the viewport.
function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [ids])

  return active
}

const SECTION_IDS = NAV_LINKS.map((l) => l.id)

export default function App() {
  const active = useScrollSpy(SECTION_IDS)

  // Content renders after the browser's initial hash jump, so honor deep links like /#projects.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav active={active} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Experience />
        <Projects />
        <Stack />
        <Contact />
      </main>
      <footer className="footer">
        <span className="label">© {new Date().getFullYear()} {SITE.name}</span>
        <a href="#about" className="label">Back to top ↑</a>
      </footer>
    </>
  )
}
