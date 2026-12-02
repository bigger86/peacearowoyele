import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useProjects } from '../hooks/useProjects'
import { SITE_EMAIL } from '../config/site'
import './About.css'

gsap.registerPlugin(ScrollTrigger)

const WHAT_I_DO = [
  { title: 'Brand identity', body: 'Logo systems, colour, type and the rules that hold them together.' },
  { title: 'Packaging', body: 'Bags, boxes, labels and cups that carry the brand off the shelf.' },
  { title: 'Campaigns & posters', body: 'Billboards, social and event posters that stop people mid-scroll.' },
  { title: 'Pitch decks', body: 'Presentations that make the idea easy to say yes to.' },
]

const PROCESS = [
  { title: 'Talk', body: 'A short call to hear your goals, your audience and what isn’t working.' },
  { title: 'Plan', body: 'A clear scope: deliverables, timeline and price, agreed before we start.' },
  { title: 'Design', body: 'I find the idea, build the system and refine it with you until it’s right.' },
]

const TOOLS = ['Illustrator', 'Photoshop', 'Figma', 'InDesign', 'Procreate']

function About() {
  const { projects } = useProjects()
  const mosaicRef = useRef(null)

  useEffect(() => {
    const items = mosaicRef.current?.querySelectorAll('.mosaic-item')
    if (!items || items.length === 0) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: mosaicRef.current,
            start: 'top 85%',
          },
        }
      )
    }, mosaicRef)

    return () => ctx.revert()
  }, [projects])

  return (
    <div className="about container">
      <section className="about-intro">
        <div>
          <h1>About me</h1>
          <p>I'm Peace Arowoyele, a brand designer working with businesses around the world.</p>
          <p className="about-intro-lede">
            Every project starts with one question: what does this brand stand for?
            Once I've found it, the logo, packaging and campaigns are all built around
            it, and anything that doesn't serve it gets cut.
          </p>
          <div className="about-intro-links">
            <Link to="/work">My work</Link>
            <Link to="/contact">Contact me</Link>
          </div>
        </div>

        <div className="about-mosaic" ref={mosaicRef}>
          {projects.slice(0, 6).map((p, i) => (
            <Link
              to={`/projects/${p.slug}`}
              key={p.id}
              className={`mosaic-item mosaic-item--${(i % 3) + 1}`}
            >
              {p.thumbnail_url ? (
                <img src={p.thumbnail_url} alt={p.title} />
              ) : (
                <span className="mosaic-item-placeholder" />
              )}
              <span className="mosaic-item-label">{p.title}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="about-section">
        <h2>What I do</h2>
        <ul className="about-numbered-list">
          {WHAT_I_DO.map((item, i) => (
            <li key={item.title}>
              <span className="about-numbered-index">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="about-section">
        <h2>How we work together</h2>
        <div className="about-process">
          {PROCESS.map((step, i) => (
            <div className="about-process-step" key={step.title}>
              <span className="about-numbered-index">{String(i + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              {i < PROCESS.length - 1 && <span className="about-process-arrow">→</span>}
            </div>
          ))}
        </div>
      </section>

      <section className="about-tools">
        <span className="about-tools-label">Tools</span>
        <h2>I work in {TOOLS.join(', ')}</h2>
      </section>

      <section className="cta-band">
        <h2>Let's build your brand.</h2>
        <div className="cta-band-links">
          <Link to="/contact" className="btn-primary">Start a project</Link>
          <a href={`mailto:${SITE_EMAIL}`}>Email me</a>
        </div>
        <Link to="/contact#consultation" className="about-consultation-link">
          Not sure what your brand needs? Book a Brand Consultation &amp; Audit →
        </Link>
      </section>
    </div>
  )
}

export default About
