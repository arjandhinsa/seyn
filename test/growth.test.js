// Changing the content files changes the whole site. Each test builds a temporary copy.
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { chromium } from 'playwright'
import { serve } from '../tools/serve.mjs'
import { buildCopy, filesIn, pages, readPage, text } from './helpers.js'

const pretend = `
products.push({
  slug: 'pretend',
  name: 'PRETENDSEYN',
  for: 'Testers',
  question: 'Does this *work*?',
  status: 'In trial',
  mark: 'loop',
  summary: 'A pretend product, for a test.',
  intro: 'This one is only here for a test.',
  now: 'Does nothing at all.',
  does: ['Sits still'],
  pathHeading: 'It follows a test.',
  path: [{ title: 'Start', now: true, body: 'It starts.' }, { title: 'Stop', body: 'It will stop.' }],
  going: 'Nowhere.',
  limits: 'It does not exist.',
  band: { heading: 'Did it *work*?', text: 'Tell the test.', iam: 'I test things', href: 'https://example.com/form' },
})
`

test('8. a fourth product appears everywhere from one entry', async () => {
  const copy = buildCopy((edit) => edit('src/content/products.js', (js) => js + pretend))
  try {
    const { routes } = await pages(copy.folder)
    for (const { path } of routes) {
      const nav = readPage(path, copy.dist).match(/<nav[\s\S]*?<\/nav>/)[0]
      assert.match(nav, /href="\/pretend"[^>]*>PRETENDSEYN</, `the menu on ${path}`)
    }
    const screens = readPage('/', copy.dist).match(/<section class="product[\s\S]*?<\/section>/g)
    assert.equal(screens.length, 3)
    const row = screens[2]
    assert.match(row, /<a class="more" href="\/pretend"/, 'its screen links to its page')
    for (const words of ['PRETENDSEYN', 'For testers', 'Does nothing at all.', 'Sits still']) assert.ok(text(row).includes(words), words)
    const page = readPage('/pretend', copy.dist)
    assert.doesNotMatch(text(page.split('<main')[1]) + text(row), /\*/, 'stars in a question are never shown')
    assert.ok(text(page.split('<main')[1]).includes('Does this work?'), 'its page asks its question')
    for (const words of ['Does this work?', 'For testers', 'This one is only here for a test.', 'It will stop.', 'Nowhere.']) assert.ok(text(page).includes(words), words)
    const picture = page.match(/og:image" content="([^"]+)"/)[1]
    assert.ok(existsSync(join(copy.dist, new URL(picture).pathname)), 'its preview picture exists')
    assert.match(readFileSync(join(copy.dist, 'sitemap.xml'), 'utf8'), /https:\/\/www\.seyn\.co\.uk\/pretend</)

    const site = await serve({ dist: copy.dist })
    const browser = await chromium.launch()
    try {
      const tab = await browser.newPage({ viewport: { width: 360, height: 800 } })
      await tab.goto(site.url)
      assert.ok((await tab.evaluate(() => document.documentElement.scrollWidth)) <= 360, 'the longer menu still fits a phone')
    } finally {
      await browser.close()
      await site.close()
    }
  } finally {
    copy.remove()
  }
})

const details = (number, office) => (js) =>
  js.replace(/companyNumber: '[^']*'/, `companyNumber: '${number}'`).replace(/registeredOffice: '[^']*'/, `registeredOffice: '${office}'`)

test('11. the footer is right with company details filled in', () => {
  const copy = buildCopy((edit) => edit('src/content/site.js', details('00000000', '1 Test Street, Testtown')))
  try {
    const footer = text(readPage('/', copy.dist).match(/<footer[\s\S]*<\/footer>/)[0])
    assert.match(footer, /Company number 00000000/)
    assert.match(footer, /Registered office: 1 Test Street, Testtown/)
    assert.doesNotMatch(copy.output, /WARNING.*company/i)
  } finally {
    copy.remove()
  }
})

test('11. the footer is right with company details empty, and the build says so', () => {
  const copy = buildCopy((edit) => edit('src/content/site.js', (js) => details('', '')(js) + '\n'))
  try {
    const footer = text(readPage('/', copy.dist).match(/<footer[\s\S]*<\/footer>/)[0])
    assert.match(footer, /SEYN Ltd/)
    assert.doesNotMatch(footer, /company number|registered office|undefined/i)
    assert.match(copy.output, /WARNING.*company number/i)
    assert.match(copy.output, /WARNING.*registered office/i)
  } finally {
    copy.remove()
  }
})

test("12. React's own checks find no mismatch between the built page and the live one", async () => {
  // React only prints its full warnings in a development build, so make one.
  const copy = buildCopy((edit) => edit('package.json', (json) => json.replaceAll('vite build', 'vite build --mode development')), {
    NODE_ENV: 'development',
  })
  const scripts = filesIn(copy.dist).filter((f) => f.endsWith('.js')).map((f) => readFileSync(f, 'utf8'))
  assert.ok(scripts.some((js) => js.includes('did not match')), 'this copy has React\'s full warnings in it')
  const site = await serve({ dist: copy.dist })
  const browser = await chromium.launch()
  try {
    const { routes } = await pages(copy.folder)
    for (const path of [...routes.map((r) => r.path), '/a-made-up-address']) {
      const page = await browser.newPage()
      const problems = []
      page.on('console', (m) => ['error', 'warning'].includes(m.type()) && !/404 \(Not Found\)/.test(m.text()) && problems.push(m.text()))
      page.on('pageerror', (e) => problems.push(e.message))
      await page.goto(site.url + path, { waitUntil: 'networkidle' })
      const alive = await page.evaluate(() => Object.keys(document.getElementById('root')).some((k) => k.startsWith('__reactContainer')))
      assert.ok(alive, `${path} started`)
      assert.deepEqual(problems, [], path)
      await page.close()
    }
  } finally {
    await browser.close()
    await site.close()
    copy.remove()
  }
})

test('11. an address set in Vercel is on the privacy page only, and hidden from search engines', () => {
  const copy = buildCopy(() => {}, { VITE_REGISTERED_OFFICE: '1 Test Street, Testtown, TE1 1ST' })
  try {
    for (const path of ['/', '/optiseyn', '/seynsei', '/about']) {
      assert.doesNotMatch(readPage(path, copy.dist), /Test Street/, path)
      assert.doesNotMatch(readPage(path, copy.dist), /noindex/, path)
    }
    const page = readPage('/privacy', copy.dist)
    assert.match(text(page), /Registered office: 1 Test Street, Testtown, TE1 1ST\./)
    assert.match(page, /<meta name="robots" content="noindex, noarchive"/)
    assert.doesNotMatch(readFileSync(join(copy.dist, 'sitemap.xml'), 'utf8'), /privacy/)
  } finally {
    copy.remove()
  }
})
