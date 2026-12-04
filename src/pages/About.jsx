import { Fragment, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useProjects } from '../hooks/useProjects'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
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
const TOOL_ROTATIONS = [-5, 5, -2, 8, -8]

function fillTo(items, count) {
  if (items.length === 0) return []
  const out = []
  for (let i = 0; i < count; i += 1) out.push(items[i % items.length])
  return out
}

function MarqueeColumn({ items, direction, duration }) {
  const track = [...items, ...items]
  return (
    <div className="about-marquee-col">
      <div
        className={`about-marquee-track about-marquee-track--${direction}`}
        style={{ animationDuration: `${duration}s` }}
      >
        {track.map((p, i) => (
          <Link to={`/projects/${p.slug}`} key={`${p.id}-${i}`} className="about-marquee-item">
            {p.thumbnail_url ? (
              <img src={p.thumbnail_url} alt={p.title} />
            ) : (
              <span className="about-marquee-placeholder" />
            )}
          </Link>
        ))}
      </div>
    </div>
  )
}

function ClusterMosaic({ projects }) {
  const clusters = fillTo(projects, 5)
  return (
    <div className="about-cluster-mosaic">
      {clusters.map((p, i) => (
        <Link to={`/projects/${p.slug}`} key={`${p.id}-${i}`} className="about-cluster">
          {p.thumbnail_url ? (
            <img src={p.thumbnail_url} alt={p.title} className="about-cluster-img about-cluster-img--back" />
          ) : (
            <span className="about-cluster-placeholder about-cluster-img--back" />
          )}
          {p.thumbnail_url ? (
            <img src={p.thumbnail_url} alt="" aria-hidden="true" className="about-cluster-img about-cluster-img--front" />
          ) : (
            <span className="about-cluster-placeholder about-cluster-img--front" />
          )}
        </Link>
      ))}
    </div>
  )
}

function ProcessArrow() {
  const [ref, inView] = useRevealOnScroll()
  return <span ref={ref} className={`about-process-arrow${inView ? ' in' : ''}`} aria-hidden="true" />
}

// "I work in [cycling tool]" — types, holds, deletes, moves to the next tool.
function ToolCycle() {
  const [shown, setShown] = useState('')
  const [cursorOn, setCursorOn] = useState(true)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setShown(TOOLS[0])
      setCursorOn(false)
      return undefined
    }

    let word = 0
    let n = 0
    let deleting = false
    let id

    function loop() {
      const current = TOOLS[word]
      n += deleting ? -1 : 1
      setShown(current.slice(0, n))
      let wait = deleting ? 45 : 85
      if (!deleting && n === current.length) { deleting = true; wait = 1500 }
      else if (deleting && n === 0) { deleting = false; word = (word + 1) % TOOLS.length; wait = 300 }
      id = setTimeout(loop, wait)
    }
    id = setTimeout(loop, 400)
    return () => clearTimeout(id)
  }, [])

  return (
    <>
      {shown}
      {cursorOn && <span className="about-tools-caret" aria-hidden="true" />}
    </>
  )
}

function About() {
  const { projects } = useProjects()
  const whatIDoRef = useRef(null)
  const [ctaRef, ctaIn] = useRevealOnScroll()
  const [chipsRef, chipsIn] = useRevealOnScroll()

  useEffect(() => {
    const items = whatIDoRef.current?.querySelectorAll('li')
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
            trigger: whatIDoRef.current,
            start: 'top 85%',
          },
        }
      )
    }, whatIDoRef)

    return () => ctx.revert()
  }, [projects])

  const marqueeA = fillTo(projects, 3)
  const marqueeB = fillTo(projects.slice().reverse(), 3)

  return (
    <div className="about container">
      <section className="about-intro">
        <div>
          <p className="about-eyebrow">About me</p>
          <p className="about-lede">I'm Peace Arowoyele, a brand designer working with businesses around the world.</p>
          <p className="about-lede about-lede--soft">
            Every project starts with one question: what does this brand stand for?
            Once I've found it, the logo, packaging and campaigns are all built around
            it, and anything that doesn't serve it gets cut.
          </p>
          <div className="about-intro-links">
            <Link to="/work" className="btn-primary">My work</Link>
            <Link to="/contact" className="btn-primary">Contact me</Link>
          </div>
        </div>

        {marqueeA.length > 0 && (
          <div className="about-marquee">
            <MarqueeColumn items={marqueeA} direction="up" duration={22} />
            <MarqueeColumn items={marqueeB} direction="down" duration={26} />
          </div>
        )}
      </section>

      <section className="about-section about-section--split">
        {marqueeA.length > 0 && <ClusterMosaic projects={projects} />}
        <div ref={whatIDoRef}>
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
        </div>
      </section>

      <section className="about-section">
        <h2>How we work together</h2>
        <div className="about-process">
          {PROCESS.map((step, i) => (
            <Fragment key={step.title}>
              <div className="about-process-step">
                <span className="about-numbered-index">{String(i + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
              {i < PROCESS.length - 1 && <ProcessArrow />}
            </Fragment>
          ))}
        </div>
      </section>

      <section className="about-tools">
        <span className="about-tools-label">Tools</span>
        <h2>I work in <ToolCycle /></h2>
        <div ref={chipsRef} className={`about-tools-floor${chipsIn ? ' in' : ''}`}>
          {TOOLS.map((tool, i) => (
            <span
              key={tool}
              className="about-tools-chip"
              style={{ '--rot': `${TOOL_ROTATIONS[i]}deg`, '--d': `${[0, 0.15, 0.35, 0.25, 0.45][i]}s` }}
            >
              {tool}
            </span>
          ))}
        </div>
      </section>

      <section className={`cta-band${ctaIn ? ' in' : ''}`} ref={ctaRef}>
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
