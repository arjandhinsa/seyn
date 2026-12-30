// The last step of `npm run build`: writes one HTML file per page, 404.html and sitemap.xml into dist/.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const dist = join(root, 'dist')
const load = (file) => import(pathToFileURL(join(root, file)).href)
const { notFound, officeForNow, render, routes } = await load('.server/server.js')
const { company, site } = await load('src/content/site.js')

// While the privacy page shows an address for now, search engines are asked to leave that page out.
const hidden = (path) => Boolean(officeForNow) && path === '/privacy'

const shell = readFileSync(join(dist, 'index.html'), 'utf8')
const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Fetch the two heading fonts early, so the first heading doesn't change shape.
const fonts = readdirSync(join(dist, 'assets')).filter((f) => /^fraunces-latin-opsz-(normal|italic)/.test(f))

function pictureFor(path) {
  const own = `/og/${path === '/' ? 'home' : path.slice(1)}.png`
  if (existsSync(join(dist, own))) return own
  console.warn(`WARNING: ${path} has no preview picture, so it uses the homepage's. Run \`npm run og\`.`)
  return '/og/home.png'
}

function head({ path, title, description }) {
  const tags = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    ...fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`),
  ]
  if (path) {
    const address = site.url + path
    tags.push(
      `<link rel="canonical" href="${address}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="${site.name}" />`,
      `<meta property="og:locale" content="en_GB" />`,
      `<meta property="og:title" content="${escape(title)}" />`,
      `<meta property="og:description" content="${escape(description)}" />`,
      `<meta property="og:url" content="${address}" />`,
      `<meta property="og:image" content="${site.url}${pictureFor(path)}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
    )
  }
  if (!path) tags.push('<meta name="robots" content="noindex" />')
  if (hidden(path)) tags.push('<meta name="robots" content="noindex, noarchive" />')
  return tags.join('\n    ')
}

function fill(marker, value, html) {
  if (!html.includes(marker)) throw new Error(`index.html no longer has ${marker}`)
  return html.replace(marker, () => value)
}

function write(file, route) {
  let html = fill('<title>SEYN</title>', head(route), shell)
  html = fill('<div id="root"></div>', `<div id="root">${render(route)}</div>`, html)
  writeFileSync(join(dist, file), html)
}

for (const route of routes) write(route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`, route)
write('404.html', notFound)

const entries = routes.filter((r) => !hidden(r.path)).map((r) => `  <url><loc>${site.url}${r.path}</loc></url>`).join('\n')
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
)

console.log(`Wrote ${routes.length} pages, 404.html and sitemap.xml`)
if (!company.companyNumber) console.warn('WARNING: the company number is empty. Add it in src/content/site.js.')
if (officeForNow) console.log('The registered office is on the privacy page only, from VITE_REGISTERED_OFFICE.')
else if (!company.registeredOffice) console.warn('WARNING: the registered office is empty. Add it in src/content/site.js, or as VITE_REGISTERED_OFFICE in Vercel.')
