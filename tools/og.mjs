// Draws the preview picture for every page into public/og/ (1200 by 630). Run it with `npm run og`
// after changing a heading, a drawing or a product, then commit the pictures.
// It uses the built page's own heading and drawing, so it needs the test browser: npx playwright install chromium
import { mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import { serve } from './serve.mjs'

const root = resolve(import.meta.dirname, '..')
const out = join(root, 'public/og')
const { routes } = await import(pathToFileURL(join(root, '.server/server.js')).href)

const style = `
  body { background: var(--edge); }
  .card { position: relative; width: 1200px; height: 630px; overflow: hidden; background: var(--edge); color: var(--white); }
  .card h1 { position: absolute; left: 64px; top: 64px; width: 560px; font-size: 92px; line-height: 0.98; }
  .card h1:has(em) { font-family: var(--serif); font-weight: 300; font-size: 128px; }
  .card .who { position: absolute; left: 64px; bottom: 56px; font-size: 30px; font-weight: 600; }
  .card .stage { position: absolute; left: 670px; top: 100px; width: 490px; padding: 0; }
  .card figcaption, .card caption, .card .stage > :nth-child(n + 2), .card .part h2, .card .puzzle .buttons { display: none; }
  .card .puzzle-question { font-size: 34px; }
  .card .eye { position: absolute; left: 680px; top: 170px; width: 440px; margin: 0; }
  .card .eye path { stroke-width: 2; }
`

mkdirSync(out, { recursive: true })
const site = await serve()
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' })
for (const { path, product } of routes) {
  await page.goto(site.url + path, { waitUntil: 'networkidle' })
  await page.addStyleTag({ content: style })
  const fits = await page.evaluate(async (who) => {
    const card = document.createElement('div')
    card.className = 'card'
    const picture = document.querySelector('.stage') ?? document.querySelector('.eye')
    const words = document.createElement('p')
    words.className = 'who'
    words.textContent = who
    card.append(document.querySelector('h1').cloneNode(true), words)
    if (picture) card.append(picture.cloneNode(true))
    document.body.replaceChildren(card)
    await document.fonts.ready
    const box = (s) => card.querySelector(s).getBoundingClientRect()
    return box('h1').bottom < box('.who').top && card.querySelector('h1').scrollWidth <= 560
  }, product ? `${product.name}, by SEYN` : 'SEYN')
  if (!fits) throw new Error(`The heading on ${path} is too long for its preview picture`)
  const file = `${path === '/' ? 'home' : path.slice(1)}.png`
  await page.screenshot({ path: join(out, file) })
  console.log(`public/og/${file}`)
}
await browser.close()
await site.close()
