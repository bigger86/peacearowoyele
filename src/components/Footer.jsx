import { Link } from 'react-router-dom'
import { useProjects } from '../hooks/useProjects'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { SITE_NAME, SITE_EMAIL, SITE_ISSUE_LABEL, SOCIAL_LINKS } from '../config/site'
import './Footer.css'

function Footer() {
  const { projects } = useProjects()
  const year = new Date().getFullYear()
  const [watermarkRef, watermarkIn] = useRevealOnScroll({ rootMargin: '0px 0px -5% 0px' })

  return (
    <footer className="site-footer">
      <div className="site-footer-main container">
        <div className="footer-col footer-col--about">
          <p>Brand designer working with businesses worldwide.</p>
          <a href={`mailto:${SITE_EMAIL}`} className="footer-email">{SITE_EMAIL}</a>
        </div>

        <div className="footer-col">
          <h4>Pages</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/work">Work</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Projects</h4>
          <ul>
            {projects.map(p => (
              <li key={p.id}><Link to={`/projects/${p.slug}`}>{p.title}</Link></li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Elsewhere</h4>
          <ul>
            <li><a href={`mailto:${SITE_EMAIL}`}>Email</a></li>
            {SOCIAL_LINKS.map(link => (
              <li key={link.label}>
                <a href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="site-footer-bottom container">
        <span>© {year} {SITE_NAME}</span>
        <span>{SITE_ISSUE_LABEL}</span>
        <a href="#top" className="footer-back-to-top">Back to top ↑</a>
      </div>

      <div className="site-footer-watermark-mask" ref={watermarkRef}>
        <div className={`site-footer-watermark${watermarkIn ? ' in' : ''}`} aria-hidden="true">{SITE_NAME}</div>
      </div>
    </footer>
  )
}

export default Footer
