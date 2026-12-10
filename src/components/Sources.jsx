import { useState } from 'react'
import { sources } from '../content.js'

export default function Sources() {
  const [active, setActive] = useState(0)

  return (
    <section className="section sources" id="sources">
      <div className="wrap sources-grid">
        <div>
          <h2>Four sources, one shortlist</h2>
          <p className="lede">We look beyond whoever happens to be applying. Candidates from every channel meet in one shortlist for your role.</p>
          <p className="source-detail" aria-live="polite">{sources[active].detail}</p>
        </div>
        <div className="funnel" data-reveal="funnel">
          <ul>
            {sources.map((s, i) => (
              <li key={s.name}>
                <button aria-pressed={active === i} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                  {s.name}
                </button>
              </li>
            ))}
          </ul>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {sources.map((s, i) => (
              <g key={s.name} className={active === i ? 'is-on' : ''}>
                <path className="wire" d={`M0 ${12.5 + i * 25} C55 ${12.5 + i * 25} 45 50 100 50`} />
                <path className="flow" d={`M0 ${12.5 + i * 25} C55 ${12.5 + i * 25} 45 50 100 50`} />
              </g>
            ))}
          </svg>
          <div className="shortlist">Your<br />shortlist</div>
        </div>
      </div>
    </section>
  )
}
