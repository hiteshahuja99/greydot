// Shows a client's logo when its file exists in src/assets/clients, otherwise the name.
const files = import.meta.glob('../assets/clients/*.{svg,png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' })

const logos = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, '').toLowerCase(), url]),
)

// "Giesecke & Devrient" -> "giesecke-devrient"; text in brackets is ignored.
const slug = (name) => name.replace(/\(.*\)/, '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')

export default function ClientName({ name }) {
  const logo = logos[slug(name)]
  return logo ? <img className="client-logo" src={logo} alt={name} /> : name
}
