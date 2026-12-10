// The three symbols from the GreyDot logo, redrawn as scalable icons.
const paths = {
  bulb: (
    <>
      <path pathLength="1" d="M9.5 17.5h5M10.5 20h3" />
      <path pathLength="1" d="M12 6.5a4.3 4.3 0 0 0-2.4 7.9c.5.4.8 1 .8 1.6v.2h3.2V16c0-.6.3-1.2.8-1.6A4.3 4.3 0 0 0 12 6.5Z" />
      <path pathLength="1" d="M12 2v1.8M4.8 4.8 6 6M19.2 4.8 18 6M2.5 11h1.8M19.7 11h1.8" />
    </>
  ),
  heart: <path pathLength="1" d="M12 19.5S4 15 4 9.4A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 8 1.4c0 5.6-8 10.1-8 10.1Z" />,
  runner: (
    <>
      <circle pathLength="1" cx="14.5" cy="4.5" r="1.7" />
      <path pathLength="1" d="m6 10 3.5-2.5 3.5.5-2.5 6 4 2.5-.5 4.5M10.5 14l-2 3.5H4.5M13 8l2 3.5h3.5" />
    </>
  ),
}

export default function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}
