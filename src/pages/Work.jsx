import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useProjects } from '../hooks/useProjects'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { SITE_EMAIL } from '../config/site'
import './Work.css'

function TypedHeading({ text }) {
  const [shown, setShown] = useState('')

  useEffect(() => {
    setShown('')
    let i = 0
    const id = setInterval(() => {
      i += 1
      setShown(text.slice(0, i))
      if (i >= text.length) clearInterval(id)
    }, 55)
    return () => clearInterval(id)
  }, [text])

  return (
    <h1 className="work-heading">
      {shown}
      <span className="work-heading-cursor" aria-hidden="true">|</span>
    </h1>
  )
}

function Work() {
  const { projects, loading, error } = useProjects()
  const [ctaRef, ctaIn] = useRevealOnScroll()

  return (
    <div className="work container">
      <TypedHeading text="My work" />

      {loading && <p className="state-msg">Loading projects…</p>}
      {error && <p className="state-msg state-msg--error">Error loading projects: {error}</p>}
      {!loading && !error && projects.length === 0 && (
        <p className="state-msg">No projects published yet.</p>
      )}

      <ul className="work-list">
        {projects.map((project, i) => {
          const number = String(i + 1).padStart(2, '0')
          const meta = [project.project_type, project.year].filter(Boolean).join(' · ')
          return (
            <li key={project.id} className="work-list-item">
              <Link to={`/projects/${project.slug}`} className="work-list-link">
                <span className="work-list-title">{project.title}</span>
                <span className="work-list-meta">{number} — {meta}</span>
              </Link>
            </li>
          )
        })}
      </ul>

      <section className={`cta-band${ctaIn ? ' in' : ''}`} ref={ctaRef}>
        <h2>Have a brand to build?</h2>
        <div className="cta-band-links">
          <Link to="/contact" className="btn-primary">Start a project</Link>
          <a href={`mailto:${SITE_EMAIL}`}>Email me</a>
        </div>
      </section>
    </div>
  )
}

export default Work
