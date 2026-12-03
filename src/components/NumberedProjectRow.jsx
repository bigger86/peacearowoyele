import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import SplitHoverText from './SplitHoverText'
import './NumberedProjectRow.css'

function NumberedProjectRow({ project, index }) {
  const number = String(index + 1).padStart(2, '0')
  const meta = [project.project_type, project.year].filter(Boolean).join(' · ')
  const rowRef = useRef(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const el = rowRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -25% 0px', threshold: 0 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Link
      to={`/projects/${project.slug}`}
      className={`numbered-row hover-group${revealed ? ' in' : ''}`}
      ref={rowRef}
    >
      <span className="numbered-row-index-mask">
        <span className="numbered-row-index numeral-outline">{number}</span>
      </span>
      <span className="numbered-row-thumb">
        {project.thumbnail_url && (
          <img src={project.thumbnail_url} alt={project.title} />
        )}
      </span>
      <span className="numbered-row-info numbered-row-wipe">
        <SplitHoverText as="span" className="numbered-row-title" text={project.title} />
        <span className="numbered-row-meta">{meta}</span>
      </span>
      <span className="numbered-row-arrow-wrap">
        <span className="numbered-row-arrow btn-circle" aria-hidden="true">→</span>
      </span>
    </Link>
  )
}

export default NumberedProjectRow
