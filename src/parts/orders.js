// The orders in the opticians' puzzle. All made up. One varifocal has no fitting height.
// The same seed always gives the same orders, so the built page and the live one match.

export const ROWS = 8

function random(seed) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const signed = (n) => `${n < 0 ? '\u2212' : n > 0 ? '+' : ''}${Math.abs(n).toFixed(2)}`
const BLANK = '\u2013'

export function makeOrders(seed) {
  const next = random(seed)
  const step = (from, to, by) => from + by * Math.floor(next() * (Math.round((to - from) / by) + 1))
  // Not the first or last row on screen: those are where people look first.
  const wrong = 2 + Math.floor(next() * (ROWS - 3))
  let number = 4100 + Math.floor(next() * 300)

  return Array.from({ length: ROWS }, (_, i) => {
    number += 1 + Math.floor(next() * 6)
    const kind = next()
    const lens = i === wrong || kind < 0.42 ? 'Varifocal' : kind < 0.9 ? 'Single vision' : 'Bifocal'
    const near = lens !== 'Single vision'
    const base = step(-5, 3.5, 0.25)
    return {
      number,
      lens,
      right: signed(base),
      left: signed(base + step(-0.5, 0.5, 0.25)),
      add: near ? signed(step(1, 2.5, 0.25)) : BLANK,
      apart: `${step(29.5, 33.5, 0.5).toFixed(1)} / ${step(29.5, 33.5, 0.5).toFixed(1)}`,
      height: near && i !== wrong ? String(step(17, 23, 1)) : BLANK,
    }
  })
}

/** The rule itself: a varifocal or bifocal needs a height. Returns the row that breaks it. */
export const check = (orders) => orders.findIndex((o) => o.lens !== 'Single vision' && o.height === BLANK)
