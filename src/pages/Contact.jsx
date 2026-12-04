import { SITE_EMAIL, SOCIAL_LINKS, CONSULTATION } from '../config/site'
import './Contact.css'

const WHAT_WE_COVER = [
  { title: 'Audit', body: 'An honest read of your brand as it stands: what is working visually, and what is holding it back.' },
  { title: 'Direction', body: 'Clear, specific advice on your logo, colour palette and typography, and where to take each of them.' },
  { title: 'Consistency', body: 'How to make your brand look like one brand everywhere: socials, website, packaging, print.' },
  { title: 'Next steps', body: 'Exactly which services you need, whether that\'s a logo, a full identity or packaging, and what can wait.' },
]

const HOW_IT_WORKS = [
  { title: 'Book', body: 'Choose the session and pay securely.' },
  { title: 'Schedule', body: 'You get a link to pick a time that suits you.' },
  { title: 'Share', body: 'Send your logo, website and social links 24 hours before, so I come prepared.' },
  { title: 'Meet', body: '45 minutes, one to one, focused entirely on your brand.' },
]

function Contact() {
  return (
    <div className="contact container">
      <section className="contact-hero">
        <div className="contact-hero-top">
          <h1>Let's work together.</h1>
          <p>Ready to start a project? Tell me about your brand. I reply within 48 hours.</p>
        </div>

        <ul className="contact-links">
          <li>
            <span>Email</span>
            <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}<em aria-hidden="true">↗</em></a>
          </li>
          {SOCIAL_LINKS.map(link => (
            <li key={link.label}>
              <span>{link.label}</span>
              <a href={link.url} target="_blank" rel="noopener noreferrer">{link.label}<em aria-hidden="true">↗</em></a>
            </li>
          ))}
        </ul>
      </section>

      <section className="consultation" id="consultation">
        <div className="consultation-intro">
          <span className="consultation-eyebrow">Brand Consultation &amp; Audit</span>
          <h2>Not sure what your brand needs?</h2>
          <p>
            Book {CONSULTATION.duration} with me before you commit to anything.
            I look closely at your brand as it stands, tell you honestly what's
            working and what isn't, and map out exactly what to do next. You
            leave with clarity, not a sales pitch.
          </p>
          <div className="consultation-price-card">
            <span className="consultation-price">{CONSULTATION.price}</span>
            <span className="consultation-duration">{CONSULTATION.duration}</span>
            <a href={CONSULTATION.bookingUrl} className="btn-primary">Book your session ↗</a>
          </div>
          <p className="consultation-note">
            If we go on to work together on your brand, the consultation is on
            me: the fee comes off your project. Valid for 30 days, branding
            projects only.
          </p>
        </div>

        <h3>What we cover</h3>
        <ul className="consultation-grid">
          {WHAT_WE_COVER.map((item, i) => (
            <li key={item.title}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h4>{item.title}</h4>
                <p>{item.body}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="consultation-bottom">
          <div>
            <h3>Who it's for</h3>
            <p>
              Business owners starting a new brand, rebranding, or unsure where
              to begin. If you know something about your brand isn't right but
              can't say what, this is for you.
            </p>
            <p>
              Already know what you need? Skip the consultation and{' '}
              <a href={`mailto:${SITE_EMAIL}`}>email me</a> to start a project.
            </p>
          </div>

          <div>
            <h3>How it works</h3>
            <ul className="consultation-steps">
              {HOW_IT_WORKS.map((step, i) => (
                <li key={step.title}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <strong>{step.title}</strong>
                  <p>{step.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
