// Takes a picture of every page at three widths into test-results/screens/. Run it with `npm run screens`.
import { mkdirSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import { serve } from './serve.mjs'

const root = resolve(import.meta.dirname, '..')
const out = join(root, 'test-results/screens')
const { routes } = await import(pathToFileURL(join(root, '.server/server.js')).href)
const shots = [...routes.map((r) => [r.path, r.path === '/' ? 'home' : r.path.slice(1)]), ['/nothing-here', '404']]

rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })
const site = await serve()
const browser = await chromium.launch()
for (const width of [360, 768, 1440]) {
  const page = await browser.newPage({ viewport: { width, height: width === 360 ? 740 : 900 }, reducedMotion: 'reduce' })
  for (const [path, name] of shots) {
    await page.goto(site.url + path, { waitUntil: 'networkidle' })
    await page.screenshot({ path: join(out, `${name}-${width}.png`), fullPage: true })
  }
  await page.close()
}
await browser.close()
await site.close()
console.log(`${shots.length * 3} pictures in test-results/screens/`)
