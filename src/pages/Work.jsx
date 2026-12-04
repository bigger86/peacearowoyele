import { useEffect, useRef, useState } from 'react'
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
    }, 90)
    return () => clearInterval(id)
  }, [text])

  return (
    <h1 className="work-heading">
      {shown}
      <span className="work-heading-cursor" aria-hidden="true">|</span>
    </h1>
  )
}

// Floating thumbnail + "view" button that trail the cursor while a row is
// hovered (desktop only — see the CSS display:none under pointer:coarse).
function HoverPreview({ project }) {
  const previewRef = useRef(null)
  const viewRef = useRef(null)
  const target = useRef({ x: 0, y: 0 })
  const pos = useRef({ x: 0, y: 0 })
  const raf = useRef(null)

  useEffect(() => {
    function onMove(e) {
      target.current = { x: e.clientX, y: e.clientY }
      const view = viewRef.current
      if (view) view.style.transform = `translate(${e.clientX - 43}px, ${e.clientY - 43}px)`
    }
    window.addEventListener('pointermove', onMove)

    function follow() {
      pos.current.x += (target.current.x - pos.current.x) * 0.15
      pos.current.y += (target.current.y - pos.current.y) * 0.15
      const preview = previewRef.current
      if (preview) {
        preview.style.transform = `translate(${pos.current.x - 136}px, ${pos.current.y - 170}px)`
      }
      raf.current = requestAnimationFrame(follow)
    }
    raf.current = requestAnimationFrame(follow)

    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf.current)
    }
  }, [])

  return (
    <>
      <div
        ref={previewRef}
        className={`work-preview${project ? ' in' : ''}`}
        style={project?.thumbnail_url ? { backgroundImage: `url(${project.thumbnail_url})` } : undefined}
        aria-hidden="true"
      />
      <div ref={viewRef} className={`work-preview-view${project ? ' in' : ''}`} aria-hidden="true">View</div>
    </>
  )
}

function Work() {
  const { projects, loading, error } = useProjects()
  const [ctaRef, ctaIn] = useRevealOnScroll()
  const [hovered, setHovered] = useState(null)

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
              <Link
                to={`/projects/${project.slug}`}
                className="work-list-link"
                onPointerEnter={() => setHovered(project)}
                onPointerLeave={() => setHovered((cur) => (cur?.id === project.id ? null : cur))}
              >
                <span className="work-list-title">{project.title}</span>
                <span className="work-list-meta">{number} — {meta}</span>
              </Link>
            </li>
          )
        })}
      </ul>

      <HoverPreview project={hovered} />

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
