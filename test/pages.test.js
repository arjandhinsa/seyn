// The built files: pages, links, redirects, words, status, size. No browser needed.
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { after, before, test } from 'node:test'
import { gzipSync } from 'node:zlib'
import { serve } from '../tools/serve.mjs'
import { dist, filesIn, pages, plain, readPage, root, text } from './helpers.js'
import { products, STATUSES } from '../src/content/products.js'
import * as home from '../src/content/home.js'
import { puzzles } from '../src/content/puzzles.js'
import * as about from '../src/content/about.js'
import * as privacy from '../src/content/privacy.js'

const { routes } = await pages()
const pick = (html, pattern) => html.match(pattern)?.[1]
const head = (html) => ({
  title: pick(html, /<title>([^<]+)<\/title>/),
  description: pick(html, /<meta name="description" content="([^"]+)"/),
  canonical: pick(html, /<link rel="canonical" href="([^"]+)"/),
  image: pick(html, /<meta property="og:image" content="([^"]+)"/),
})

let site
before(async () => (site = await serve({ dist })))
after(() => site.close())

/** Every sentence written for a page, wherever it sits in the content files. */
const strings = (value) =>
  typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : []

test('1. every page is a real HTML file with its own words and details', () => {
  assert.deepEqual(
    routes.map((r) => r.path),
    ['/', ...products.map((p) => `/${p.slug}`), '/about', '/privacy'],
  )
  const seen = { title: new Set(), description: new Set(), canonical: new Set(), image: new Set() }
  for (const { path } of routes) {
    const html = readPage(path)
    assert.equal(html.match(/<h1[\s>]/g)?.length, 1, `${path} has one main heading`)
    for (const [name, value] of Object.entries(head(html))) {
      assert.ok(value, `${path} has a ${name}`)
      assert.ok(!seen[name].has(value), `${path} has its own ${name}`)
      seen[name].add(value)
    }
    assert.equal(head(html).canonical, `https://www.seyn.co.uk${path}`)
    const picture = join(dist, new URL(head(html).image).pathname)
    assert.ok(existsSync(picture), `${path} has a preview picture`)
    const png = readFileSync(picture)
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], `${path} picture is 1200 by 630`)
  }
})

test('1. the words in the content files are on the pages', () => {
  const check = (path, sentences) => {
    const words = text(readPage(path))
    for (const s of sentences) assert.ok(words.includes(plain(s)), `${path} says: ${s}`)
  }
  for (const p of products) {
    const { slug, mark, puzzle, drawing, stages, summary, band, now, does, shot, path, for: who, ...shown } = p
    check(`/${slug}`, [...strings(shown).filter((s) => !s.startsWith('https:')), band.heading, band.text])
    check(`/${slug}`, path.flatMap((step) => [step.title, step.body]))
    if (shot) check(`/${slug}`, [shot.caption])
    check(`/${slug}`, [`For ${who.toLowerCase()}`])
    // The homepage: the product's own screen.
    if (puzzle) {
      check('/', [puzzles[puzzle].question, puzzles[puzzle].task, puzzles[puzzle].note])
      check(`/${slug}`, [...stages, puzzles[puzzle].note])
    }
    check('/', [p.name, `For ${who.toLowerCase()}`, now, ...does, band.iam, `More about ${p.name}`])
  }
  check('/', [home.hero.heading, home.hero.line, home.hero.note, home.band.heading, home.band.text])
  check('/about', [about.heading, about.opening, ...about.paragraphs, ...about.principles.flatMap((p) => [p.title, p.body])])
  check('/privacy', strings(privacy.sections))
})

test('1. the four principles are word for word what they were', () => {
  const words = text(readPage('/about'))
  for (const principle of [
    'I Easier, then better Remove the friction first, then make what remains fit the person.',
    'II Proof before promises Every tool will be evaluated before it ships, and shown to work before we say it does.',
    'III Empathy first Every tool starts from the person it serves.',
    "IV Don't settle for fine Fine is a ceiling. We build for better.",
  ]) {
    assert.ok(words.includes(principle), principle)
  }
})

test('1. product pages keep the six parts in order', () => {
  for (const p of products) {
    const words = text(readPage(`/${p.slug}`).split('<main')[1])
    const order = [p.name, plain(p.question), p.intro, p.pathHeading, "Where it's going", p.going, "What it doesn't do", plain(p.limits), p.help && plain(p.help), plain(p.band.heading)]
    let at = -1
    for (const part of order.filter(Boolean)) {
      const next = words.indexOf(part, at + 1)
      assert.ok(next > at, `${p.name}: "${part}" is there and in order`)
      at = next
    }
  }
})

test('1. every step says whether the prototype does it today or it is only planned', () => {
  for (const p of products) {
    const steps = readPage(`/${p.slug}`).match(/<li class="step[\s\S]*?<\/li>/g)
    assert.equal(steps.length, p.path.length)
    p.path.forEach((step, i) => {
      assert.ok(text(steps[i]).includes(step.title))
      assert.equal(text(steps[i]).includes('In the prototype'), Boolean(step.now), step.title)
      assert.equal(text(steps[i]).includes('Separate demo'), Boolean(step.separate), step.title)
      assert.equal(text(steps[i]).includes('Planned'), !step.now && !step.separate, step.title)
    })
    assert.ok(p.path.some((s) => s.now) && p.path.some((s) => !s.now), `${p.name} shows both`)
    for (const step of p.path.filter((s) => !s.now && !s.separate)) assert.match(step.body, /\b[Ww]ill\b/, `${step.title} is planned, so it says "will"`)
  }
})

test('1. the homepage keeps its parts in order', () => {
  const words = text(readPage('/').split('<main')[1])
  const order = [
    plain(home.hero.heading), home.hero.line, home.hero.note,
    ...products.flatMap((p) => [p.name, p.now]),
    home.band.heading, ...products.map((p) => p.band.iam),
    'Be seyn.', 'hello@seyn.co.uk', '@getseyn', '@seynseiapp', 'Privacy',
  ]
  let at = -1
  for (const part of order) {
    const next = words.indexOf(part, at + 1)
    assert.ok(next > at, `"${part}" is there and in order`)
    at = next
  }
})

test('1. the steps are on each product page, and not on the homepage', () => {
  assert.doesNotMatch(text(readPage('/')), /Planned|Where it's going/)
  assert.doesNotMatch(readPage('/'), /class="(step|stop|path)/)
})

test('1. OPTISEYN shows the real prototype, described for people who cannot see it', () => {
  const { shot, checks, asks } = products[0]
  const page = readPage('/optiseyn')
  assert.ok(existsSync(join(dist, shot.src)))
  assert.match(page, /<img src="\/optiseyn-panel\.webp"[^>]*alt="The prototype says: Check\. Right height is missing\. A varifocal needs both\./)
  for (const words of [checks.heading, ...checks.list, ...asks.map((a) => a.heading)]) assert.ok(text(page).includes(words), words)
  assert.match(text(page), /hasn't been connected to a real practice system yet/)
})

test('puzzles: every round has one answer that can be found, and no brand names', () => {
  for (const [name, p] of Object.entries(puzzles)) {
    for (const r of p.rounds) {
      if (p.kind === 'clients') {
        assert.deepEqual([...r.order].sort(), [...r.rows].sort())
        assert.ok(p.people[r.order[0]].why, name)
        assert.notEqual(r.rows[0], r.order[0], 'the answer is not the first line')
      }
    }
    assert.ok(p.rounds.length >= 3)
  }
  assert.doesNotMatch(JSON.stringify(puzzles), /Varilux|Crizal|Essilor/i)
})

test('6. nothing claims more than the prototypes do', () => {
  for (const { path } of [...routes, { path: '/404' }]) {
    const words = text(readPage(path))
    for (const gone of [/will never replace/i, /rent confirmed/i, /could confirm/i, /compared with last pair/i, /since the last pair/i, /thousandth of a second/i, /rent claimed/i, /the market says/i, /found it in \d/i]) {
      assert.doesNotMatch(words, gone, `${path} says ${gone}`)
    }
  }
  const front = text(readPage('/'))
  const all = routes.map((r) => text(readPage(r.path))).join(' ')
  for (const later of [/vets?\b/i, /pharmac/i, /dentist/i, /small business/i, /propert(y|ies)/i, /landlord/i, /RECYN|PROPSCREYN|SEYNARIO|CEYNTS/]) assert.doesNotMatch(all, later, `the site says ${later}`)
  for (const later of [/vets?\b/i, /pharmac/i, /dentist/i, /small business/i, /\bAI\b/, /judge/i]) assert.doesNotMatch(front, later, `the homepage says ${later}`)
  // The AI judge is only ever a planned step.
  for (const p of products) {
    for (const step of p.path) if (/\bAI\b|judge/i.test(step.title + step.body)) assert.ok(!step.now, `${step.title} is planned`)
    for (const [key, value] of Object.entries(p)) {
      if (key !== 'path') assert.doesNotMatch(JSON.stringify(value), /\bAI\b|judge/i, `${p.name} ${key}`)
    }
  }
  assert.match(text(readPage('/optiseyn')), /doesn't replace one/)
  assert.equal(front.match(/Neither is in real use yet\./g).length, 1, 'said once, plainly')
  assert.match(text(readPage('/seynsei')), /It's only been tried with made-up clients\. Clinical and regulatory checks come before any real client uses it\./)
  assert.doesNotMatch(routes.map((r) => text(readPage(r.path))).join(' '), /undergoing|clinical trial/i)
  assert.match(text(readPage('/optiseyn')), /Finds who is overdue and who to call first, on made-up data\. Separate demo/)
  assert.match(text(readPage('/optiseyn')), /Planned\. None of this is built yet\. One system for the whole optical practice\./)
})

test('2. every link inside the site goes somewhere real', async () => {
  const from = [...routes.map((r) => readPage(r.path)), readFileSync(join(dist, '404.html'), 'utf8')]
  const links = new Set(from.flatMap((html) => [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1])))
  for (const link of links) {
    if (/^(mailto|tel):/.test(link)) continue
    const url = new URL(link, 'https://www.seyn.co.uk')
    if (url.host !== 'www.seyn.co.uk') {
      assert.equal(url.protocol, 'https:', link)
      continue
    }
    const answer = await fetch(site.url + url.pathname, { redirect: 'manual' })
    assert.equal(answer.status, 200, `${link} opens`)
  }
  for (const html of from) {
    for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(html.includes(`id="${id}"`), `#${id} exists`)
  }
})

test('2. each trade has its own form, on its own page and on the homepage', () => {
  const forms = { optiseyn: '2jLb1j', seynsei: 'PR6Eqd' }
  const links = (path) => [...readPage(path).split('<section class="band')[1].matchAll(/<a class="btn[^"]*" href="([^"]+)"[^>]*>([^<]+)</g)].map((m) => [m[1], text(m[2])])
  const all = products.map((p) => [`https://tally.so/r/${forms[p.slug]}`, p.band.iam])
  assert.deepEqual(links('/'), all)
  assert.deepEqual(links('/about'), all)
  for (const p of products) assert.deepEqual(links(`/${p.slug}`), [[`https://tally.so/r/${forms[p.slug]}`, 'Tell us about it']])
  for (const id of Object.values(forms)) assert.ok(readPage('/privacy').includes(`https://tally.so/r/${id}`), `the privacy page covers ${id}`)
})

test('the footer has the company number, and no home address is published', () => {
  for (const { path } of routes) {
    const words = text(readPage(path))
    assert.match(words, /SEYN Ltd\. Registered in England and Wales\. Company number 16484405\./, path)
    assert.doesNotMatch(words, /\b[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}\b/, `${path} shows a postcode`)
  }
})

test('3. a made-up address gives the 404 page', async () => {
  for (const path of ['/nope', '/seynsei/nope', '/assets/nope.js']) {
    const answer = await fetch(site.url + path)
    assert.equal(answer.status, 404, path)
    assert.match(answer.headers.get('content-type'), /text\/html/)
    assert.match(text(await answer.text()), /We can't see that page\./)
  }
})

test('3. redirects, clean addresses and headers follow vercel.json', async () => {
  const wanted = {
    '/dispenseyn': '/optiseyn',
    '/screyn': '/',
    '/property': '/',
    '/wellbeing': '/seynsei',
    '/systems': '/',
    '/apps': '/',
    '/music': '/',
    '/marketing': '/',
  }
  for (const [from, to] of Object.entries(wanted)) {
    const answer = await fetch(site.url + from, { redirect: 'manual' })
    assert.equal(answer.status, 307, `${from} is temporary`)
    assert.equal(answer.headers.get('location'), to)
    assert.equal((await fetch(site.url + from)).status, 200, `${from} lands`)
  }
  for (const [from, to] of [['/about/', '/about'], ['/about.html', '/about']]) {
    const answer = await fetch(site.url + from, { redirect: 'manual' })
    assert.equal(answer.headers.get('location'), to)
  }
  const { headers } = await fetch(site.url + '/about')
  assert.equal(headers.get('x-content-type-options'), 'nosniff')
  assert.ok(headers.get('referrer-policy'))

  const config = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'))
  assert.equal(config.rewrites, undefined)
  assert.equal(config.outputDirectory, 'dist')
  assert.equal(config.buildCommand, 'npm run build')
})

test('6. nothing banned appears anywhere in the built site', () => {
  const banned = [
    /clinically[ -]proven/i, /NHS[ -]approved/i, /\beffective(ly|ness)?\b/i, /guarantee/i, /revolutionary/i, /AI[ -]powered/i,
    /SCREYN/i, /xV204y/, /DISPENSEYN/i, /PROPSCREYN/i, /VETSEYN/i, /DENTASEYN/i, /PHARMASEYN/i,
    /recall\.seyn/i, /github/i, /spotify/i, /playlist/i, /arjan|dhinsa/i, /fonts\.(googleapis|gstatic)/i, /\u2014|&mdash;|\\u2014/,
  ]
  for (const file of filesIn(dist).filter((f) => /\.(html|js|css|xml|txt|svg|json)$/.test(f))) {
    const contents = readFileSync(file, 'utf8')
    for (const word of banned) assert.doesNotMatch(contents, word, `${file} has ${word}`)
    assert.doesNotMatch(contents, /clinically/i, `${file} says "clinically"`)
  }
})

test('6. every number on a page is one we can show', () => {
  // The made-up orders and drawings are left out, and must say they're made up.
  // Helplines, "day or night" cover, row numbers, and the date on the privacy page.
  const allowed = new Set(['111', '116', '123', '999', '1', '2', '3', '30', '2026', '404'])
  const details = readFileSync(join(root, 'src/content/site.js'), 'utf8')
  for (const { path } of routes) {
    const html = readPage(path).split('<body')[1]
    const examples = html.match(/<(figure|div)[^>]*data-example[\s\S]*?<\/(figure|table)>/g) ?? []
    if (examples.length) assert.match(text(html), /made up|made-up (figures|data|orders|deals)/i, `${path} says its examples are made up`)
    const rest = examples.reduce((left, example) => left.replace(example, ' '), html)
    for (const number of text(rest).match(/\d+/g) ?? []) {
      assert.ok(allowed.has(number) || details.includes(number), `${path} shows the number ${number}`)
    }
  }
})

test('7. every status is one of the three allowed, and nothing is Live', () => {
  assert.deepEqual(STATUSES, ['In development', 'In trial', 'Live'])
  const all = products.flatMap((p) => [p.status, ...(p.family ?? []).map((f) => f.status)])
  for (const status of all) assert.ok(STATUSES.includes(status), status)
  assert.ok(!all.includes('Live'))
  for (const { path } of routes) {
    for (const [, shown] of readPage(path).matchAll(/class="status"[^>]*>([\s\S]*?)<\/span>/g)) {
      assert.ok(STATUSES.includes(text(shown)), `${path} shows "${shown}"`)
    }
  }
})

test('the sitemap lists every page', () => {
  const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8')
  const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  assert.deepEqual(listed, routes.map((r) => `https://www.seyn.co.uk${r.path}`))
  assert.match(readFileSync(join(dist, 'robots.txt'), 'utf8'), /Sitemap: https:\/\/www\.seyn\.co\.uk\/sitemap\.xml/)
})

test('13. JavaScript sent to the browser is under 70 kB compressed', () => {
  const size = filesIn(dist)
    .filter((f) => f.endsWith('.js'))
    .reduce((sum, f) => sum + gzipSync(readFileSync(f)).length, 0)
  console.log(`JavaScript: ${(size / 1000).toFixed(1)} kB compressed`)
  assert.ok(size < 70_000)
})
