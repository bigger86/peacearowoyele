import { Link } from 'react-router-dom'
import SplitHoverText from './SplitHoverText'
import './NumberedProjectRow.css'

function NumberedProjectRow({ project, index }) {
  const number = String(index + 1).padStart(2, '0')
  const meta = [project.project_type, project.year].filter(Boolean).join(' · ')

  return (
    <Link to={`/projects/${project.slug}`} className="numbered-row hover-group">
      <span className="numbered-row-index numeral-outline">{number}</span>
      <span className="numbered-row-thumb">
        {project.thumbnail_url && (
          <img src={project.thumbnail_url} alt={project.title} />
        )}
      </span>
      <span className="numbered-row-info">
        <SplitHoverText as="span" className="numbered-row-title" text={project.title} />
        <span className="numbered-row-meta">{meta}</span>
      </span>
      <span className="numbered-row-arrow btn-circle" aria-hidden="true">→</span>
    </Link>
  )
}

export default NumberedProjectRow
