// Scrolls without changing the URL, so the page also works inside previews and sub-paths.
export const goTo = (id) => (e) => {
  e.preventDefault()
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })
}
