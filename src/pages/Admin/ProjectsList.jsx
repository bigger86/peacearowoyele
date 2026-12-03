import { Link } from 'react-router-dom'
import { useProjects } from '../../hooks/useProjects'
import { supabase } from '../../lib/supabase'
import './ProjectsList.css'

function ProjectsList() {
  const { projects, loading, error, refetch } = useProjects({ includeAll: true })

  const handleDelete = async (project) => {
    if (!confirm(`Delete "${project.title}"? This also removes its images.`)) return

    const { error: deleteError } = await supabase
      .from('projects')
      .delete()
      .eq('id', project.id)

    if (deleteError) {
      alert(`Error deleting project: ${deleteError.message}`)
      return
    }

    await refetch()
  }

  return (
    <div className="projects-list-page">
      <div className="projects-list-header">
        <Link to="/admin/dashboard" className="back-link">← Back to Dashboard</Link>
        <div className="projects-list-header-row">
          <h1>Manage Projects</h1>
          <Link to="/admin/projects/new" className="admin-btn-primary">
            <span className="btn-icon">+</span>
            Add New Project
          </Link>
        </div>
      </div>

      <div className="projects-list-container">
        {loading ? (
          <div className="loading-state">Loading projects...</div>
        ) : error ? (
          <div className="error-state">Error loading projects: {error}</div>
        ) : projects.length === 0 ? (
          <div className="empty-state">
            <h3>No projects yet</h3>
            <p>Get started by adding your first project</p>
            <Link to="/admin/projects/new" className="admin-btn-primary">Add Project</Link>
          </div>
        ) : (
          <div className="projects-list">
            {projects.map(project => (
              <div key={project.id} className="project-item">
                <div className="project-thumbnail">
                  {project.thumbnail_url ? (
                    <img src={project.thumbnail_url} alt={project.title} />
                  ) : (
                    <div className="thumbnail-placeholder">No Image</div>
                  )}
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p className="project-meta">
                    <span className={`status-badge status-${project.status}`}>{project.status}</span>
                    <span className="project-slug">/{project.slug}</span>
                  </p>
                </div>
                <div className="project-item-actions">
                  <Link to={`/admin/projects/${project.id}/edit`} className="btn-edit">Edit</Link>
                  <button type="button" onClick={() => handleDelete(project)} className="btn-delete">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ProjectsList
