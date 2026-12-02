import { Link } from 'react-router-dom'
import { useProjects } from '../hooks/useProjects'
import NumberedProjectRow from '../components/NumberedProjectRow'
import { SITE_EMAIL } from '../config/site'
import './Work.css'

function Work() {
  const { projects, loading, error } = useProjects()

  return (
    <div className="work container">
      <h1 className="work-heading">My work</h1>

      {loading && <p className="state-msg">Loading projects…</p>}
      {error && <p className="state-msg state-msg--error">Error loading projects: {error}</p>}
      {!loading && !error && projects.length === 0 && (
        <p className="state-msg">No projects published yet.</p>
      )}

      <div className="work-list">
        {projects.map((project, i) => (
          <NumberedProjectRow key={project.id} project={project} index={i} />
        ))}
      </div>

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

export default Work
