import { useEffect, useRef, useState } from 'react'
import { useMotionOn } from '../motion.js'

// Words light up one by one as the reader scrolls through the sentence.
export default function Statement({ text }) {
  const ref = useRef(null)
  const [progress, setProgress] = useState(0)
  const motion = useMotionOn()
  const words = text.split(' ')

  useEffect(() => {
    const update = () => {
      const { top } = ref.current.getBoundingClientRect()
      const h = window.innerHeight
      setProgress(Math.min(1, Math.max(0, (h * 0.9 - top) / (h * 0.55))))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <p className="statement" ref={ref}>
      {words.map((w, i) => (
        <span key={i} className={!motion || progress * words.length > i ? 'lit' : ''}>{w} </span>
      ))}
    </p>
  )
}
