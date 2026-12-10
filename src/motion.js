import { useEffect, useSyncExternalStore } from 'react'

// One switch for all animation: off if the visitor pauses it or prefers reduced motion.
const query = window.matchMedia('(prefers-reduced-motion: reduce)')
const listeners = new Set()
let paused = false

const emit = () => listeners.forEach((fn) => fn())
query.addEventListener('change', emit)

export const toggleMotion = () => {
  paused = !paused
  emit()
}

const subscribe = (fn) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export const useMotionOn = () => useSyncExternalStore(subscribe, () => !paused && !query.matches)
export const usePaused = () => useSyncExternalStore(subscribe, () => paused)

// Marks [data-reveal] elements as they scroll into view.
export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.setAttribute('data-in', '')
          io.unobserve(e.target)
        }),
      { rootMargin: '0px 0px -12% 0px' },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
