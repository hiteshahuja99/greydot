import { useEffect, useRef, useState } from 'react'
import logo from '../assets/greydot-logo.png'
import { contact, nav } from '../content.js'
import { goTo } from '../scroll.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [current, setCurrent] = useState('')
  const bar = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
      const passed = nav.filter(([, id]) => document.getElementById(id)?.getBoundingClientRect().top < window.innerHeight * 0.4)
      setCurrent(passed.length ? passed[passed.length - 1][1] : '')
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const click = (id) => (e) => {
    setOpen(false)
    goTo(id)(e)
  }

  return (
    <header className={`header ${scrolled || open ? 'is-solid' : ''}`}>
      <div className="wrap header-row">
        <a href="#top" onClick={click('top')} className="brand">
          <img src={logo} alt="GreyDot Consulting" />
        </a>
        <button className="menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={open ? 'is-open' : ''} aria-label="Main">
          {nav.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={click(id)} aria-current={current === id ? 'true' : undefined}>{label}</a>
          ))}
          <a href={contact.whatsappHref} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className="btn btn-ink" aria-label="Discuss a role on WhatsApp">Discuss a role</a>
        </nav>
      </div>
      <div className="progress" ref={bar} aria-hidden="true" />
    </header>
  )
}
