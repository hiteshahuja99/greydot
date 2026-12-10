import { useEffect, useMemo, useState } from 'react'
import { closures } from '../content.js'
import { useMotionOn } from '../motion.js'

const COLS = 14
const ROWS = 11
const GAP = 40
const W = COLS * GAP
const H = ROWS * GAP

// Stable pseudo-random numbers so the pool looks the same on every visit.
const rand = (n) => {
  const x = Math.sin(n * 91.7) * 43758.5453
  return x - Math.floor(x)
}

// Where the right candidate sits for each role, as [column, row].
const spots = [[9, 3], [3, 6], [10, 7], [4, 2], [7, 5], [11, 4], [2, 8], [8, 8], [5, 4], [10, 2], [6, 7]]
const featured = [0, 2, 4, 6, 10]

export default function TalentPool() {
  const [active, setActive] = useState(null)
  const [lens, setLens] = useState(null)
  const [found, setFound] = useState(false)
  const [manual, setManual] = useState(false)
  const [pointer, setPointer] = useState(null)
  const motion = useMotionOn()

  const dots = useMemo(
    () =>
      Array.from({ length: COLS * ROWS }, (_, i) => ({
        c: i % COLS,
        r: Math.floor(i / COLS),
        x: (i % COLS) * GAP + GAP / 2 + (rand(i) - 0.5) * 12,
        y: Math.floor(i / COLS) * GAP + GAP / 2 + (rand(i + 500) - 0.5) * 12,
        s: 3.5 + rand(i + 900) * 3,
      })),
    [],
  )

  // Pick the first role shortly after load, then tour the others until the visitor takes over.
  useEffect(() => {
    if (manual || (!motion && active !== null)) return
    const next = active === null ? 2 : featured[(featured.indexOf(active) + 1) % featured.length]
    const t = setTimeout(() => setActive(next), active === null ? 900 : 3800)
    return () => clearTimeout(t)
  }, [active, manual, motion])

  // The lens checks one wrong spot before settling on the right one.
  useEffect(() => {
    if (active === null) return
    if (!motion) {
      setLens(spots[active])
      setFound(true)
      return
    }
    setFound(false)
    setLens(spots[(active + 5) % spots.length])
    const move = setTimeout(() => setLens(spots[active]), 650)
    const done = setTimeout(() => setFound(true), 1350)
    return () => {
      clearTimeout(move)
      clearTimeout(done)
    }
  }, [active, motion])

  const [col, row] = active === null ? [-9, -9] : spots[active]
  const target = lens && dots[lens[1] * COLS + lens[0]]

  const track = (e) => {
    if (!motion || e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    setPointer({ x: ((e.clientX - box.left) / box.width) * W, y: ((e.clientY - box.top) / box.height) * H })
  }

  const swell = (d) => (pointer ? 1 + Math.max(0, 1 - Math.hypot(d.x - pointer.x, d.y - pointer.y) / 90) * 0.9 : 1)

  const toneFor = (d) => {
    if (!found) return ''
    const dc = d.c - col
    const dr = d.r - row
    if (dc === 0 && dr === 0) return 'is-fit'
    if ((dc === -1 && dr === 0) || (dc === 1 && dr === 1)) return 'is-short-a'
    if ((dc === 0 && dr === -1) || (dc === -1 && dr === 1)) return 'is-short-b'
    return ''
  }

  return (
    <div className="pool">
      <div className="pool-stage">
        <svg onPointerMove={track} onPointerLeave={() => setPointer(null)} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="A field of grey dots representing a talent pool, with one highlighted as the right fit">
          {dots.map((d, i) => (
            <g key={i} className="dot-in" style={{ animationDelay: `${(d.c + d.r) * 35}ms` }}>
              <g className="dot-swell" style={{ transformOrigin: `${d.x}px ${d.y}px`, transform: `scale(${swell(d)})` }}>
                <circle cx={d.x} cy={d.y} r={d.s} className={`dot ${toneFor(d)}`} />
              </g>
            </g>
          ))}
          {found && <circle key={active} className="ping" cx={dots[row * COLS + col].x} cy={dots[row * COLS + col].y} r="20" />}
          {target && (
            <g className="lens" style={{ transform: `translate(${target.x}px, ${target.y}px)` }}>
              <circle r="62" />
              <path d="m44 44 30 30" />
            </g>
          )}
        </svg>
        <p className="pool-result" aria-live={manual ? 'polite' : 'off'}>
          {found ? <>Recently closed<strong key={active}>{closures[active]}</strong></> : 'Searching the talent pool'}
        </p>
      </div>
      <div className="pool-roles" role="group" aria-label="Show a recently closed role">
        {featured.map((i) => (
          <button key={i} aria-pressed={active === i} onClick={() => { setManual(true); setActive(i) }}>{closures[i]}</button>
        ))}
      </div>
    </div>
  )
}
