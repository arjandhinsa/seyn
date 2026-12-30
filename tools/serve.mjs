// Serves dist/ the way Vercel will: redirects, clean addresses, headers and the 404 page, from vercel.json.
// Run it with `npm run serve`. The tests use it too.
import { readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
}

const isFile = (path) => statSync(path, { throwIfNoEntry: false })?.isFile() ?? false

export async function serve({ dist = join(root, 'dist'), port = 0 } = {}) {
  const config = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'))

  const server = createServer((request, response) => {
    const { pathname, search } = new URL(request.url, 'http://localhost')
    for (const rule of config.headers) {
      if (new RegExp(`^${rule.source}$`).test(pathname)) for (const h of rule.headers) response.setHeader(h.key, h.value)
    }
    const send = (status, to) => response.writeHead(status, { location: to + search }).end()

    if (config.trailingSlash === false && pathname !== '/' && pathname.endsWith('/')) {
      return send(308, `/${pathname.replace(/^\/+|\/+$/g, '')}`)
    }
    const redirect = config.redirects.find((r) => r.source === pathname)
    if (redirect) return send(redirect.permanent ? 308 : 307, redirect.destination)
    if (config.cleanUrls && pathname.endsWith('.html')) return send(308, pathname.replace(/(index)?\.html$/, '') || '/')

    let path
    try {
      path = normalize(decodeURIComponent(pathname))
    } catch {
      path = '/404'
    }
    const options = path === '/' ? ['index.html'] : [path, ...(config.cleanUrls ? [`${path}.html`] : [])]
    const found = options.map((o) => join(dist, o)).find(isFile)
    const file = found ?? join(dist, '404.html')
    response.writeHead(found ? 200 : 404, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
    response.end(readFileSync(file))
  })

  await new Promise((done, fail) => server.once('error', fail).listen(port, '127.0.0.1', done))
  return {
    url: `http://127.0.0.1:${server.address().port}`,
    close: () => new Promise((done) => (server.closeAllConnections(), server.close(done))),
  }
}

if (process.argv[1] === import.meta.filename) {
  const { url } = await serve({ port: Number(process.env.PORT) || 4180 })
  console.log(`The built site is at ${url} (Ctrl+C to stop)`)
}
