import { useState, useRef, useEffect } from 'react'
import FadeIn from '../components/FadeIn'
import SectionHeader from '../components/SectionHeader'
import { SITE } from '../data'

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | copied | error
  const timer = useRef()

  useEffect(() => () => clearTimeout(timer.current), [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email)
      setStatus('copied')
    } catch {
      setStatus('error')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus('idle'), 2500)
  }

  const statusText = { idle: 'Copy', copied: 'Copied!', error: 'Copy failed' }[status]

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <SectionHeader
        index="04"
        eyebrow="Contact"
        title="Let's Talk"
        id="contact-title"
        intro="Open to interesting problems, freelance work, and full-time roles."
      />
      <FadeIn delay={0.1} className="contact">
        <button type="button" className="contact__copy" onClick={handleCopy}>
          <span className="contact__email">{SITE.email}</span>
          <span className={`contact__status${status === 'copied' ? ' contact__status--ok' : ''}`} aria-hidden="true">
            {statusText}
          </span>
          <span className="sr-only">Copy email address</span>
        </button>
        <p className="sr-only" role="status" aria-live="polite">
          {status === 'copied' ? 'Email address copied to clipboard' : status === 'error' ? 'Could not copy email address' : ''}
        </p>
        <ul className="contact__links">
          <li><a className="text-link" href={`mailto:${SITE.email}`}>Email</a></li>
          <li><a className="text-link" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></li>
          <li><a className="text-link" href={SITE.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a></li>
        </ul>
      </FadeIn>
    </section>
  )
}
