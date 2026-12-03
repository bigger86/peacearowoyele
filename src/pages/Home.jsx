import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useProjects } from '../hooks/useProjects'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import NumberedProjectRow from '../components/NumberedProjectRow'
import { SITE_NAME, SITE_ROLE, SITE_EMAIL } from '../config/site'
import heroPortrait from '../assets/hero-portrait.jpg'
import './Home.css'

// Strip start offsets (ms) and shared duration, from the measured spec.
const STRIP_STARTS = [30, 110, 190, 270, 350]
const STRIP_DURATION = 1100
const LETTER_INTERVAL = 110
const WORD_PAUSE = 260

function easeInOutQuart(p) {
  return p < 0.5 ? 8 * p ** 4 : 1 - (-2 * p + 2) ** 4 / 2
}

function useHeroIntro(firstName, lastName) {
  const stripRefs = useRef([])
  const [typed, setTyped] = useState(['', ''])
  const [cursorLine, setCursorLine] = useState(0)
  const [cursorOn, setCursorOn] = useState(false)
  const [roleOn, setRoleOn] = useState(false)

  useEffect(() => {
    let raf
    const start = performance.now()

    function tick(now) {
      const t = now - start
      let done = true
      STRIP_STARTS.forEach((offset, i) => {
        const p = Math.min(Math.max((t - offset) / STRIP_DURATION, 0), 1)
        if (p < 1) done = false
        const eased = easeInOutQuart(p)
        const el = stripRefs.current[i]
        if (el) el.style.height = `${(1 - eased) * 100}%`
      })
      if (!done) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    const timers = []
    let i = 0
    setCursorOn(true)

    function typeNext() {
      if (i < firstName.length) {
        i += 1
        setTyped(([, l2]) => [firstName.slice(0, i), l2])
        timers.push(setTimeout(typeNext, LETTER_INTERVAL))
      } else if (i === firstName.length) {
        i += 1
        timers.push(setTimeout(() => {
          setCursorLine(1)
          typeSecond()
        }, WORD_PAUSE))
      }
    }

    let j = 0
    function typeSecond() {
      if (j < lastName.length) {
        j += 1
        setTyped(([l1]) => [l1, lastName.slice(0, j)])
        timers.push(setTimeout(typeSecond, LETTER_INTERVAL))
      } else {
        timers.push(setTimeout(() => setRoleOn(true), 300))
      }
    }

    timers.push(setTimeout(typeNext, 1470))

    return () => timers.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return { stripRefs, typed, cursorLine, cursorOn, roleOn }
}

function Home() {
  const { projects, loading, error } = useProjects()
  const featured = projects.filter(p => p.featured).slice(0, 6)
  const list = (featured.length > 0 ? featured : projects).slice(0, 6)

  const [firstName, ...restName] = SITE_NAME.split(' ')
  const lastName = restName.join(' ')

  const { stripRefs, typed, cursorLine, cursorOn, roleOn } = useHeroIntro(firstName, lastName)

  const [statementRef, statementIn] = useRevealOnScroll()
  const [featuredRef, featuredIn] = useRevealOnScroll()
  const [ctaRef, ctaIn] = useRevealOnScroll()

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-photo" aria-hidden="true">
          <img src={heroPortrait} alt="" className="hero-photo-img" />
          {STRIP_STARTS.map((_, i) => (
            <span
              key={i}
              ref={(el) => { stripRefs.current[i] = el }}
              className="hero-photo-strip"
              style={{ left: `${i * 20}%` }}
            />
          ))}
        </div>
        <div className="hero-text">
          <h1 className="hero-name">
            <span className="hero-name-line">
              {typed[0]}
              {cursorLine === 0 && cursorOn && <span className="hero-cursor" />}
            </span>
            <span className="hero-name-line">
              {typed[1]}
              {cursorLine === 1 && cursorOn && <span className="hero-cursor" />}
            </span>
          </h1>
          <p className={`hero-role${roleOn ? ' in' : ''}`}>{SITE_ROLE}</p>
        </div>
      </section>

      <section className="statement container" ref={statementRef}>
        <h2 className={`statement-heading${statementIn ? ' in' : ''}`}>
          <span>Logos,</span>
          <span>Branding,</span>
          <span>Packaging,</span>
          <span>Campaigns.</span>
        </h2>
        <div className={`statement-links${statementIn ? ' in' : ''}`}>
          <Link to="/about" className="btn-primary">About me</Link>
          <Link to="/work" className="btn-primary">My work</Link>
        </div>
      </section>

      <section className="featured container">
        <div className="featured-grid">
          <div className={`featured-header${featuredIn ? ' in' : ''}`} ref={featuredRef}>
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

      <section className={`cta-band${ctaIn ? ' in' : ''}`} ref={ctaRef}>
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
