// The site in a real browser: no JavaScript, privacy, keyboard, widths, movement, errors.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { after, before, test } from 'node:test'
import { chromium } from 'playwright'
import { serve } from '../tools/serve.mjs'
import { check, makeOrders, ROWS } from '../src/parts/orders.js'
import { puzzles } from '../src/content/puzzles.js'
import { dist, pages, readPage, text } from './helpers.js'

const { routes } = await pages()
const paths = [...routes.map((r) => r.path), '/a-made-up-address']
const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8')

// Only one order is a Tab stop. The arrow keys move between the rest.
const STOPS = 'a[href], button:not([tabindex="-1"])'

let browser, site
before(async () => {
  site = await serve({ dist })
  browser = await chromium.launch()
})
after(async () => {
  await browser?.close()
  await site?.close()
})

/** Opens a page in a fresh browser, runs the check, and closes it again. */
async function open(path, options, check) {
  const context = await browser.newContext(options)
  const page = await context.newPage()
  try {
    await page.goto(site.url + path, { waitUntil: 'networkidle' })
    await check(page, context)
  } finally {
    await context.close()
  }
}

test('4. with JavaScript off, every page can be read and every link works', async () => {
  for (const { path } of routes) {
    const links = []
    await open(path, { javaScriptEnabled: false, reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } }, async (page) => {
      // The "Show me" button needs JavaScript, so it isn't shown without it.
      const wanted = text(readPage(path).match(/<main[\s\S]*<\/main>/)[0].replace(/<button class="btn[^>]*>[^<]*<\/button>/g, '')).replace(/\s+/g, '').toLowerCase()
      const seen = (await page.locator('main').innerText()).replace(/\s+/g, '').toLowerCase()
      assert.equal(seen, wanted, `${path} shows all its words`)
      for (const el of await page.locator('main h1, main h2, main h3, main p').all()) {
        assert.ok(await el.isVisible(), `${path}: ${await el.innerText()}`)
      }
      // Playwright calls see-through words visible, so look for those separately.
      const faded = await page.evaluate(() =>
        [...document.querySelectorAll('body *')].filter((el) => getComputedStyle(el).opacity !== '1').map((el) => el.outerHTML.slice(0, 80)),
      )
      assert.deepEqual(faded, [], `${path} has see-through parts`)
      for (const a of await page.locator('a[href^="/"]').all()) links.push(await a.getAttribute('href'))
    })
    for (const href of new Set(links)) {
      await open(path, { javaScriptEnabled: false }, async (page) => {
        await page.locator(`a[href="${href}"]`).first().click()
        await page.waitForURL(site.url + href)
        assert.ok(await page.locator('h1').isVisible(), `${path} to ${href}`)
      })
    }
  }
})

test('5. pages ask no other website for anything and set no cookies', async () => {
  for (const path of paths) {
    const context = await browser.newContext()
    const page = await context.newPage()
    const others = []
    page.on('request', (r) => {
      if (!r.url().startsWith(site.url) && !r.url().startsWith('data:')) others.push(r.url())
    })
    await page.goto(site.url + path, { waitUntil: 'networkidle' })
    await page.mouse.wheel(0, 20_000)
    await page.waitForTimeout(200)
    assert.deepEqual(others, [], path)
    assert.deepEqual(await context.cookies(), [], path)
    assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0, path)
    await context.close()
  }
})

test('9. axe finds no serious problems', async () => {
  for (const path of paths) {
    for (const width of [360, 1440]) {
      await open(path, { viewport: { width, height: 900 }, reducedMotion: 'reduce' }, async (page) => {
        await page.evaluate(axe)
        const { violations } = await page.evaluate(() => window.axe.run())
        const found = violations.filter((v) => ['serious', 'critical'].includes(v.impact))
        assert.deepEqual(found.map((v) => `${v.id}: ${v.nodes[0].html}`), [], `${path} at ${width}`)
      })
    }
  }
})

test('9. every link can be reached and seen with the keyboard', async () => {
  for (const path of paths) {
    await open(path, { reducedMotion: 'reduce' }, async (page) => {
      const total = await page.locator(STOPS).count()
      const reached = new Set()
      for (let i = 0; i < total; i++) {
        await page.keyboard.press('Tab')
        const now = await page.evaluate(() => {
          const el = document.activeElement
          const style = getComputedStyle(el)
          const box = el.getBoundingClientRect()
          return {
            index: [...document.querySelectorAll('a[href], button:not([tabindex="-1"])')].indexOf(el),
            name: el.textContent || el.getAttribute('aria-label'),
            ring: style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) >= 2,
            onScreen: box.width > 0 && box.bottom > 0 && box.top < innerHeight,
          }
        })
        assert.ok(now.ring, `${path}: "${now.name}" shows focus`)
        assert.ok(now.onScreen, `${path}: "${now.name}" is on screen`)
        reached.add(now.index)
      }
      assert.equal(reached.size, total, `${path}: all ${total} links reached`)
    })
  }
  await open('/', {}, async (page) => {
    await page.locator('.product .more').first().focus()
    await page.keyboard.press('Enter')
    await page.waitForURL(site.url + routes[1].path)
  })
})

test('10. no sideways scrolling, and the menu fits', async () => {
  for (const path of paths) {
    for (const width of [360, 768, 1440]) {
      await open(path, { viewport: { width, height: 800 } }, async (page) => {
        const sizes = await page.evaluate(() => {
          const over = [...document.querySelectorAll('body *')].filter(
            (el) => !el.closest('svg') && el.getBoundingClientRect().right > innerWidth + 0.5,
          )
          return { page: document.documentElement.scrollWidth, over: over.map((el) => el.className || el.tagName) }
        })
        assert.ok(sizes.page <= width, `${path} is ${sizes.page} wide at ${width}`)
        assert.deepEqual(sizes.over, [], `${path} at ${width}`)
        for (const link of await page.locator('nav a').all()) assert.ok(await link.isVisible())
      })
    }
  }
})

test('12. no errors in the browser console', async () => {
  for (const { path } of routes) {
    const context = await browser.newContext()
    const page = await context.newPage()
    const problems = []
    page.on('console', (m) => ['error', 'warning'].includes(m.type()) && problems.push(m.text()))
    page.on('pageerror', (e) => problems.push(e.message))
    await page.goto(site.url + path, { waitUntil: 'networkidle' })
    assert.deepEqual(problems, [], path)
    await context.close()
  }
})

const SIZES = [{ width: 1440, height: 900 }, { width: 360, height: 760 }]

test('orders: exactly one is wrong, for many different sets', () => {
  for (let seed = 1; seed < 3000; seed++) {
    const orders = makeOrders(seed)
    const wrong = orders.filter((o) => o.lens !== 'Single vision' && o.height === '\u2013')
    assert.equal(orders.length, ROWS)
    assert.equal(wrong.length, 1, `seed ${seed}`)
    assert.equal(orders[check(orders)], wrong[0])
    assert.equal(new Set(orders.map((o) => o.number)).size, orders.length, 'no number twice')
  }
})

test('puzzles: each can be played to the end on the homepage, by tapping and by keyboard', async () => {
  const places = [['/', 'orders'], ['/', 'clients']]
  for (const viewport of SIZES) {
    for (const [path, name] of places) {
      await open(path, { viewport }, async (page) => {
        const puzzle = page.locator(`[data-puzzle="${name}"]`)
        const status = puzzle.locator('[role=status]')
        const words = puzzles[name]
        for (const [i, round] of words.rounds.entries()) {
          assert.equal(await status.innerText(), words.task)
          const answer = round.answer ?? round.order[0]
          const choice = (label) => puzzle.locator('.lines button', { hasText: String(label) })
          if (i === 1) {
            await puzzle.getByRole('button', { name: 'Show me' }).click()
          } else {
            const wrong = words.kind === 'orders' ? round.orders.find((o) => o.number !== answer).number : round.rows.find((r) => r !== answer)
            if (wrong) {
              await choice(wrong).click()
              assert.equal(await puzzle.locator('.line-lit').count(), 0)
              assert.notEqual(await status.innerText(), words.task)
            }
            await choice(answer).focus()
            await page.keyboard.press('Enter')
          }
          assert.match(await puzzle.locator('.line-lit').innerText(), new RegExp(answer))
          assert.ok((await page.evaluate(() => document.documentElement.scrollWidth)) <= viewport.width)
          await puzzle.getByRole('button', { name: words.next }).click()
        }
        assert.equal(await status.innerText(), words.task)
      })
    }
  }
})

test('puzzles: only on the homepage. A product\'s page shows the finished screen, with nothing to play', async () => {
  for (const [path, name] of [['/optiseyn', 'orders'], ['/seynsei', 'clients']]) {
    await open(path, {}, async (page) => {
      assert.equal(await page.locator('main button, [data-puzzle]').count(), 0, path)
      const round = puzzles[name].rounds[0]
      assert.match(await page.locator(`[data-still="${name}"] .line-lit`).innerText(), new RegExp(round.answer ?? round.order[0]))
    })
  }
})

test('the first screen sends each person to their own puzzle', async () => {
  for (const viewport of SIZES) {
    await open('/', { viewport, reducedMotion: 'reduce' }, async (page) => {
      const links = page.locator('.opening-screen .btn')
      assert.deepEqual(await links.allInnerTexts(), ["I'm an optician", "I'm a therapist"])
      for (const [i, name] of ['orders', 'clients'].entries()) {
        await page.evaluate(() => scrollTo(0, 0))
        await links.nth(i).click()
        await page.waitForTimeout(100)
        const { y } = await page.locator(`[data-puzzle="${name}"]`).boundingBox()
        assert.ok(y >= 0 && y < viewport.height / 2, `${name} is on screen, at ${y}`)
      }
    })
  }
})

test('look: links are easy to tap on a phone', async () => {
  for (const path of paths) {
    await open(path, { viewport: SIZES[1] }, async (page) => {
      const small = await page.evaluate(() =>
        [...document.querySelectorAll('nav a, footer a, .help a, .btn, .more')]
          .filter((el) => el.getBoundingClientRect().height < 36)
          .map((el) => `${el.textContent} ${el.getBoundingClientRect().height}`),
      )
      assert.deepEqual(small, [], path)
    })
  }
})

test('look: every dark area is the one deep green, and the page is clear glass', async () => {
  for (const path of paths) {
    await open(path, { viewport: SIZES[0], reducedMotion: 'reduce' }, async (page) => {
      const colours = await page.evaluate(() => {
        const dark = (c) => { const [r, g, b] = c.match(/\d+/g).map(Number); return (r * 299 + g * 587 + b * 114) / 1000 < 60 }
        const areas = [...document.querySelectorAll('header, section, footer, .band, .stage, .opening-screen')]
          .map((el) => getComputedStyle(el).backgroundColor)
          .filter((c) => !c.endsWith(', 0)') && dark(c))
        return { areas: [...new Set(areas)], page: getComputedStyle(document.body).backgroundColor, heading: getComputedStyle(document.querySelector('h1')).fontFamily, text: getComputedStyle(document.body).fontFamily }
      })
      assert.deepEqual(colours.areas, ['rgb(10, 40, 38)'], `${path}: dark areas`)
      assert.equal(colours.page, 'rgb(240, 245, 243)', `${path}: glass`)
      assert.match(colours.heading, path === '/' ? /Fraunces/ : /Archivo/, `${path}: heading`)
      assert.match(colours.text, /Archivo/, `${path}: text`)
    })
  }
})

test('look: nothing moves with reduced motion', async () => {
  await open('/', { reducedMotion: 'reduce', viewport: SIZES[0] }, async (page) => {
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
    for (let i = 0; i < 2; i++) await page.getByRole('button', { name: 'Show me' }).first().click()
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
  })
})

test('look: no text is smaller than 13px on a phone or 14px on a computer', async () => {
  for (const path of paths) {
    for (const viewport of SIZES) {
      await open(path, { viewport }, async (page) => {
        const small = await page.evaluate(() => {
          const least = innerWidth > 760 ? 14 : 13
          return [...document.querySelectorAll('body *')]
            .filter((el) => !el.closest('svg') && el.getClientRects().length && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()))
            .filter((el) => parseFloat(getComputedStyle(el).fontSize) < least)
            .map((el) => el.textContent)
        })
        assert.deepEqual(small, [], `${path} at ${viewport.width}`)
      })
    }
  }
})
