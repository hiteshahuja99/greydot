// Downloads client logos from each company's own website into src/assets/clients/.
// Run with:  npm run logos     Then open the folder and check every file before publishing.
import { mkdir, writeFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// logo: direct file seen on the official site. site: homepage to search when no file address is known.
export const clients = [
  { slug: 'welspun', logo: 'https://www.welspuncorp.com/images/logo.png', check: 'this is the Welspun Corp logo; confirm which Welspun company is your client' },
  { slug: 'huse', logo: 'https://huse.energy/wp-content/uploads/2024/01/Artboard-1.png' },
  { slug: 'landis-gyr', logo: 'https://www.landisgyr.com/content/dam/landisgyr/logos/brand-logos/Landis-Gyr_Logo_Horizontal_Grey.png' },
  { slug: 'mobileum', logo: 'https://www.mobileum.com/templates/mobileum//img/brand/brand.svg' },
  { slug: 'epsilon-carbon', site: 'https://www.epsiloncarbon.com/' },
  { slug: 'matter-motor-works', site: 'https://matter.in/' },
  { slug: 'giesecke-devrient', site: 'https://www.gi-de.com/en/' },
  { slug: 'wadhwani-foundation', site: 'https://wadhwanifoundation.org/' },
  { slug: 'esds-software-solutions', site: 'https://www.esds.co.in/' },
  { slug: 'upl', site: 'https://www.upl-ltd.com/', check: 'website address is from general knowledge, not verified; confirm the logo' },
  { slug: 'la-technologies', site: 'https://la-technologiesindia.com/', check: 'confirm this Mumbai company is your client' },
  { slug: 'nirvana-solutions', site: 'https://nirvanasolutions.com/', check: 'confirm this is your client; several firms share the name' },
]

// Not fetched, because the right company could not be identified.
export const manual = ['lico-materials', 'aura-energy', 'meridian-enterprises']

const TYPES = { 'image/svg+xml': 'svg', 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }
const headers = { 'User-Agent': 'Mozilla/5.0 (logo fetch for client list)' }

const get = async (url) => {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(20000) })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res
}

// First <img> on the page whose file name, alt, class or id mentions "logo".
export function findLogo(html, base) {
  for (const [tag] of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/logo/i.test(tag)) continue
    const attr = (name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*["']([^"']+)["']`, 'i'))?.[1]
    const src = attr('data-src') || attr('src')
    if (src && !src.startsWith('data:')) return new URL(src.replace(/&amp;/g, '&'), base).href
  }
  return null
}

export async function run(list, dir) {
  await mkdir(dir, { recursive: true })
  const have = (await readdir(dir)).map((f) => f.replace(/\.\w+$/, ''))
  for (const c of list) {
    if (have.includes(c.slug)) {
      console.log(`kept     ${c.slug} (file already there)`)
      continue
    }
    try {
      let url = c.logo
      if (!url) {
        const page = await get(c.site)
        url = findLogo(await page.text(), page.url)
        if (!url) throw new Error('no logo image found on the homepage')
      }
      const res = await get(url)
      const ext = TYPES[res.headers.get('content-type')?.split(';')[0]]
      if (!ext) throw new Error('address did not return an image')
      const data = Buffer.from(await res.arrayBuffer())
      if (data.length > 2_000_000) throw new Error('file is larger than 2 MB')
      await writeFile(path.join(dir, `${c.slug}.${ext}`), data)
      console.log(`saved    ${c.slug}.${ext}  from ${url}${c.check ? `\n         CHECK: ${c.check}` : ''}`)
    } catch (err) {
      console.log(`missing  ${c.slug}: ${err.message}  (${c.logo || c.site})`)
    }
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await run(clients, fileURLToPath(new URL('../src/assets/clients/', import.meta.url)))
  console.log(`\nAdd by hand: ${manual.join(', ')}`)
}
