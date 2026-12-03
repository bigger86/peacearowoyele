import { Link } from 'react-router-dom'
import { useProjects } from '../hooks/useProjects'
import NumberedProjectRow from '../components/NumberedProjectRow'
import { SITE_NAME, SITE_ROLE, SITE_EMAIL } from '../config/site'
import './Home.css'

function Home() {
  const { projects, loading, error } = useProjects()
  const featured = projects.filter(p => p.featured).slice(0, 6)
  const list = (featured.length > 0 ? featured : projects).slice(0, 6)

  const [firstName, ...restName] = SITE_NAME.split(' ')
  const lastName = restName.join(' ')

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-photo" aria-hidden="true">
          <span className="hero-photo-placeholder">Photo</span>
        </div>
        <div className="hero-text">
          <h1 className="hero-name">
            <span>{firstName}</span>
            <span>{lastName}</span>
          </h1>
          <p className="hero-role">{SITE_ROLE}</p>
        </div>
      </section>

      <section className="statement container">
        <h2 className="statement-heading">
          <span>Logos,</span>
          <span>Branding,</span>
          <span>Packaging,</span>
          <span>Campaigns.</span>
        </h2>
        <div className="statement-links">
          <Link to="/about" className="btn-primary">About me</Link>
          <Link to="/work" className="btn-primary">My work</Link>
        </div>
      </section>

      <section className="featured container">
        <div className="featured-grid">
          <div className="featured-header">
            <h2><span>Featured</span><span>work</span></h2>
            <p>Every project starts with one idea, carried all the way from the logo to the last poster.</p>
            <Link to="/work" className="featured-all-link btn-primary">All work</Link>
          </div>

          <div className="featured-list">
            {loading && <p className="state-msg">Loading projects…</p>}
            {error && <p className="state-msg state-msg--error">Error loading projects: {error}</p>}
            {!loading && !error && list.length === 0 && (
              <p className="state-msg">No projects published yet.</p>
            )}
            {list.map((project, i) => (
              <NumberedProjectRow key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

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

export default Home
