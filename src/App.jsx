import { Fragment } from 'react'
import { toggleMotion, useMotionOn, usePaused, useReveal } from './motion.js'
import Statement from './components/Statement.jsx'
import ClientName from './components/ClientName.jsx'
import Header from './components/Header.jsx'
import TalentPool from './components/TalentPool.jsx'
import Sources from './components/Sources.jsx'
import Contact from './components/Contact.jsx'
import Icon from './components/Icon.jsx'
import logo from './assets/greydot-logo.png'
import { clients, closures, contact, sectors, services, team, values } from './content.js'
import { goTo } from './scroll.js'

const headline = 'Elevating your talent acquisition experience'

// Cards lean a soft light toward the mouse.
const glow = (e) => {
  const box = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - box.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - box.top}px`)
}

export default function App() {
  useReveal()
  const motion = useMotionOn()
  const paused = usePaused()
  const half = Math.ceil(clients.length / 2)
  const rows = [clients.slice(0, half), clients.slice(half)]

  return (
    <div className={motion ? 'site' : 'site still'}>
      <Header />
      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <h1>
                {headline.split(' ').map((w, i) => (
                  <Fragment key={w}>
                    <span className="word"><span style={{ animationDelay: `${i * 110}ms` }}>{w}</span></span>{' '}
                  </Fragment>
                ))}
              </h1>
              <p className="lede">GreyDot is a boutique HR consulting firm. We partner with employers to identify, attract and hire the best talent for their businesses, across sectors.</p>
              <div className="actions">
                <a href={contact.whatsappHref} target="_blank" rel="noreferrer" className="btn btn-ink" aria-label="Discuss a role on WhatsApp">Discuss a role</a>
                <a href="#services" onClick={goTo('services')} className="btn btn-line">See our services</a>
              </div>
            </div>
            <TalentPool />
          </div>
        </section>

        <section className="section about" id="about">
          <div className="wrap">
            <Statement text="Our bespoke solutions combine industry expertise with technology to make hiring smarter." />
            <div className="two-sides" data-reveal="lines">
              <div>
                <h3>Centred on the employer</h3>
                <p>We research each client thoroughly, so our search starts from how your business actually works.</p>
              </div>
              <div>
                <h3>Centred on the candidate too</h3>
                <p>We study each candidate’s potential and aspirations to ascertain the right fit.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="wrap">
            <h2>What we offer</h2>
            <div className="services" data-reveal="deal">
              {services.map((s) => (
                <article key={s.name} className={`service tone-${s.tone}`} onPointerMove={glow}>
                  <h3>{s.name}</h3>
                  <p>{s.summary}</p>
                  <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <a href="#contact" onClick={goTo('contact')}>Enquire about {s.name.toLowerCase()}</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section approach" id="approach">
          <div className="wrap">
            <h2>How we work</h2>
            <div className="values" data-reveal="draw">
              {values.map((v) => (
                <article key={v.title} className={`value value-${v.icon}`}>
                  <span className="badge"><Icon name={v.icon} /></span>
                  <h3>{v.title}</h3>
                  <p>{v.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Sources />

        <section className="section sectors" id="sectors">
          <div className="wrap">
            <h2>Sectors we hire for</h2>
            <p className="lede">We focus on talent search across sectors, with particular experience in these.</p>
            <ul data-reveal="rows">
              {sectors.map((name, i) => (
                <li key={name} style={{ '--i': i }}><span>{name}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" id="closures">
          <div className="wrap split">
            <div>
              <h2>Recent closures</h2>
              <p className="lede">A sample of the roles we have filled lately, from leadership seats to specialist positions.</p>
            </div>
            <ul className="closures" data-reveal="pop">{closures.map((c, i) => <li key={c} style={{ '--i': i }}>{c}</li>)}</ul>
          </div>
        </section>

        <section className="section clients" id="clients">
          <div className="wrap">
            <h2>Our clients</h2>
          </div>
          {rows.map((row, r) => (
            <div className={`marquee ${r ? 'reverse' : ''}`} key={r}>
              <ul>{row.map((c) => <li key={c}><ClientName name={c} /></li>)}</ul>
              <ul aria-hidden="true">{row.map((c) => <li key={c}><ClientName name={c} /></li>)}</ul>
              <ul aria-hidden="true">{row.map((c) => <li key={c}><ClientName name={c} /></li>)}</ul>
            </div>
          ))}
        </section>

        <section className="section" id="team">
          <div className="wrap">
            <h2>The people you will work with</h2>
            <div className="team" data-reveal="team">
              {team.map((p) => (
                <article key={p.name}>
                  <span className={`avatar tone-${p.tone}`} aria-hidden="true">{p.name.split(' ').map((n) => n[0]).join('')}</span>
                  <div>
                    <h3>{p.name}</h3>
                    <p className="role">{p.role}</p>
                    <p>{p.bio}</p>
                    <ul>{p.focus.map((f) => <li key={f}>{f}</li>)}</ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>

      <footer>
        <div className="wrap footer-row">
          <img src={logo} alt="GreyDot Consulting" />
          <p>{contact.company}<br />{contact.address}</p>
          <p><a href={contact.phoneHref}>{contact.phone}</a><br /><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
          <p>© {new Date().getFullYear()} {contact.company}</p>
        </div>
      </footer>

      <button className="motion-btn" data-paused={paused} aria-label={paused ? 'Play animations' : 'Pause animations'} onClick={toggleMotion}>
        {paused ? 'Play animations' : 'Pause animations'}
      </button>
    </div>
  )
}
