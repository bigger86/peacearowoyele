import { useParams, Link } from 'react-router-dom'
import { useProjectDetails } from '../hooks/useProjectDetails'
import { useProjects } from '../hooks/useProjects'
import PaletteSwatches from '../components/PaletteSwatches'
import ScrollGallery from '../components/ScrollGallery'
import { SITE_EMAIL } from '../config/site'
import './ProjectDetail.css'

function ProjectDetail() {
  const { slug } = useParams()
  const { project, conceptImages, galleryImages, loading, error } = useProjectDetails(slug)
  const { projects } = useProjects()

  if (loading) {
    return (
      <div className="project-detail container">
        <p className="state-msg">Loading project…</p>
      </div>
    )
  }

  if (error || !project) {
    return (
      <div className="project-detail container">
        <Link to="/work" className="project-detail-back">← All work</Link>
        <p className="state-msg">Project not found.</p>
      </div>
    )
  }

  const index = projects.findIndex(p => p.slug === slug)
  const number = index >= 0 ? String(index + 1).padStart(2, '0') : '01'
  const nextProject = index >= 0 ? projects[(index + 1) % projects.length] : null
  const meta = [project.project_type, project.year].filter(Boolean).join(' · ')

  return (
    <div className="project-detail container">
      <Link to="/work" className="project-detail-back">← All work</Link>

      <div className="project-detail-tag">
        <span>Project</span>
        <span>{number}</span>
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

      {project.statement && (
        <section className="project-detail-statement">
          <h2>{project.statement}</h2>
        </section>
      )}

      {project.palette && project.palette.length > 0 && (
        <section className="project-detail-section">
          <h2>Palette</h2>
          <PaletteSwatches palette={project.palette} />
        </section>
      )}

      {(project.concept_heading || conceptImages.length > 0) && (
        <section className="project-detail-concept">
          <div>
            {project.concept_heading && <h2>{project.concept_heading}</h2>}
            {project.concept_body && <p>{project.concept_body}</p>}
          </div>
          <div className="project-detail-concept-images">
            {conceptImages.map(img => (
              <img key={img.id} src={img.image_url} alt={img.alt_text || ''} />
            ))}
          </div>
        </section>
      )}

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

      <section className="cta-band">
        <h2>Have a brand to build?</h2>
        <div className="cta-band-links">
          <Link to="/contact" className="btn-primary">Start a project</Link>
          <a href={`mailto:${SITE_EMAIL}`}>Email me</a>
        </div>
      </section>
    </div>
  )
}

export default ProjectDetail
