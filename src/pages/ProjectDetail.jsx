import { useParams, Link } from 'react-router-dom'
import { useProjectDetails } from '../hooks/useProjectDetails'
import { useProjects } from '../hooks/useProjects'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import PaletteSwatches from '../components/PaletteSwatches'
import ScrollGallery from '../components/ScrollGallery'
import { SITE_EMAIL } from '../config/site'
import './ProjectDetail.css'

function contrastColor(hex) {
  if (!hex) return null
  const clean = hex.replace('#', '')
  if (clean.length !== 6) return null
  const r = parseInt(clean.slice(0, 2), 16)
  const g = parseInt(clean.slice(2, 4), 16)
  const b = parseInt(clean.slice(4, 6), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.55 ? '#1a1a1a' : '#f5f0e8'
}

function paletteSwatch(project, index) {
  const palette = project.palette || []
  if (palette.length === 0) return null
  return palette[index % palette.length]
}

function ProjectDetail() {
  const { slug } = useParams()
  const { project, conceptImages, galleryImages, loading, error } = useProjectDetails(slug)
  const { projects } = useProjects()
  const [ctaRef, ctaIn] = useRevealOnScroll()

  if (loading) {
    return (
      <div className="project-detail">
        <p className="state-msg container">Loading project…</p>
      </div>
    )
  }

  if (error || !project) {
    return (
      <div className="project-detail">
        <div className="container">
          <Link to="/work" className="project-detail-back">← All work</Link>
          <p className="state-msg">Project not found.</p>
        </div>
      </div>
    )
  }

  const index = projects.findIndex(p => p.slug === slug)
  const number = index >= 0 ? String(index + 1).padStart(2, '0') : '01'
  const nextProject = index >= 0 ? projects[(index + 1) % projects.length] : null
  const meta = [project.project_type, project.year].filter(Boolean).join(' · ')

  const statementSwatch = paletteSwatch(project, 0)
  const paletteSectionSwatch = paletteSwatch(project, 3) || paletteSwatch(project, 1)
  const conceptSwatch = paletteSwatch(project, 2) || paletteSwatch(project, 1)

  return (
    <div className="project-detail">
      <div className="container">
        <Link to="/work" className="project-detail-back">← All work</Link>

        <div className="project-detail-tag">
          <span className="project-detail-tag-number" aria-hidden="true">{number}</span>
          <span className="project-detail-tag-label">Project</span>
        </div>

        <h1 className="project-detail-title">{project.title}</h1>

        {project.description && (
          <p className="project-detail-description">{project.description}</p>
        )}

        <div className="project-detail-meta">
          {project.role && (
            <div>
              <h2>My role</h2>
              <p>{project.role}</p>
            </div>
          )}
          <div className="project-detail-meta-grid">
            {project.project_type && (
              <div><span>Type</span><p>{project.project_type}</p></div>
            )}
            {project.year && (
              <div><span>Year</span><p>{project.year}</p></div>
            )}
            {project.deliverables && (
              <div><span>Deliverables</span><p>{project.deliverables}</p></div>
            )}
          </div>
        </div>
      </div>

      {project.statement && (
        <section
          className="project-detail-statement"
          style={statementSwatch ? {
            backgroundColor: statementSwatch.hex,
            color: contrastColor(statementSwatch.hex),
          } : undefined}
        >
          <h2>{project.statement}</h2>
        </section>
      )}

      {project.palette && project.palette.length > 0 && (
        <section
          className="project-detail-section project-detail-section--palette"
          style={paletteSectionSwatch ? {
            backgroundColor: paletteSectionSwatch.hex,
            color: contrastColor(paletteSectionSwatch.hex),
          } : undefined}
        >
          <div className="container">
            <h2>Palette</h2>
            <PaletteSwatches palette={project.palette} />
          </div>
        </section>
      )}

      {(project.concept_heading || conceptImages.length > 0) && (
        <section
          className="project-detail-section project-detail-section--concept"
          style={conceptSwatch ? {
            backgroundColor: conceptSwatch.hex,
            color: contrastColor(conceptSwatch.hex),
          } : undefined}
        >
          <div className="container project-detail-concept">
            <div>
              {project.concept_heading && <h2>{project.concept_heading}</h2>}
              {project.concept_body && <p>{project.concept_body}</p>}
            </div>
            <div className="project-detail-concept-images">
              {conceptImages.slice(0, 2).map((img, i) => (
                <img
                  key={img.id}
                  src={img.image_url}
                  alt={img.alt_text || ''}
                  className={`project-detail-concept-img project-detail-concept-img--${i === 0 ? 'back' : 'front'}`}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="container">
        {meta && <p className="project-detail-meta-line">{meta}</p>}

        <section className="project-detail-section">
          <ScrollGallery images={galleryImages} />
        </section>

        {nextProject && (
          <Link to={`/projects/${nextProject.slug}`} className="project-detail-next">
            <div>
              <span>Next project</span>
              <h2>{nextProject.title} →</h2>
            </div>
            {nextProject.thumbnail_url && <img src={nextProject.thumbnail_url} alt={nextProject.title} />}
          </Link>
        )}

        <section className={`cta-band${ctaIn ? ' in' : ''}`} ref={ctaRef}>
          <h2>Have a brand to build?</h2>
          <div className="cta-band-links">
            <Link to="/contact" className="btn-primary">Start a project</Link>
            <a href={`mailto:${SITE_EMAIL}`}>Email me</a>
          </div>
        </section>
      </div>
    </div>
  )
}

export default ProjectDetail
