// One puzzle per product, on the homepage only. Its own page shows the first round, finished. src/parts/Puzzle.jsx draws them.
// The orders and clients are made up, and every answer is the one the prototype gives.
// If a prototype's rules change, change these too. Don't add an example without running it through the prototype first.

import { check, makeOrders } from '../parts/orders.js'

export const shared = { show: 'Show me' }

export const puzzles = {
  // Eight orders, one varifocal with no height. The number picks the set: the same number always gives the same orders.
  orders: {
    kind: 'orders',
    question: 'One of these orders is wrong.',
    task: 'Every varifocal needs a fitting height. Tap the one without it.',
    next: 'More orders',
    note: 'Made-up orders.',
    columns: ['Order', 'Lens', 'Right', 'Left', 'Add', 'Mono PDs', 'Height'],
    missing: 'Missing',
    miss: (order) => (order.lens === 'Single vision' ? `${order.number} is fine. Single vision doesn't need a height here.` : `${order.number} is fine. Its height is ${order.height}.`),
    found: 'You found it. OPTISEYN catches this before the order goes.',
    shown: 'There it is. OPTISEYN catches this before the order goes.',
    why: 'A varifocal with no height.',
    rounds: [44, 7, 19, 28, 63].map((set) => {
      const orders = makeOrders(set)
      return { orders, answer: orders[check(orders)].number }
    }),
  },

  // scores: anxiety after each try, 0 to 10. A client who stopped early has 'stopped'.
  clients: {
    kind: 'clients',
    question: 'Who needs you first?',
    task: "Each number is how anxious they felt after a try, out of 10. Tap the client you'd look at first.",
    next: 'Another week',
    note: 'These clients are made up.',
    columns: ['Client', 'Anxiety after each try', 'Last try'],
    miss: (name, flag) => (flag ? `${name}: ${flag.toLowerCase()}. Someone needs you sooner.` : `${name} is doing fine. Someone needs you sooner.`),
    found: (name) => `Yes. ${name} goes to the top.`,
    shown: (name) => `${name} goes to the top.`,
    rounds: [
      { rows: ['Client 1', 'Client 2', 'Client 3', 'Client 4', 'Client 6'], order: ['Client 4', 'Client 6', 'Client 2', 'Client 3', 'Client 1'] },
      { rows: ['Client 1', 'Client 2', 'Client 5', 'Client 6', 'Client 7'], order: ['Client 5', 'Client 6', 'Client 2', 'Client 7', 'Client 1'] },
      { rows: ['Client 1', 'Client 3', 'Client 6', 'Client 7', 'Client 8'], order: ['Client 6', 'Client 3', 'Client 7', 'Client 1', 'Client 8'] },
    ],
    people: {
      'Client 1': { scores: [6], last: '1 day ago' },
      'Client 2': { scores: [3, 4, 2], last: '1 day ago', flag: 'Ready to move up' },
      'Client 3': { scores: [5, 3, 4], last: '2 days ago', flag: 'Ready to move up' },
      'Client 4': { scores: [4, 5, 9], last: '1 day ago', flag: 'Anxiety spike', why: 'Their last try ended at 9 out of 10. Look before the next session.' },
      'Client 5': { scores: [8, 'stopped'], last: '2 days ago', flag: 'Found it too hard', why: 'One try left them more anxious, and they stopped the next. Easier steps are ready to review.' },
      'Client 6': { scores: [4], last: '9 days ago', flag: 'Stuck', why: "They haven't tried for 9 days. It's time to review their plan." },
      'Client 7': { scores: [3, 2, 2], last: '1 day ago', flag: 'Ready to move up' },
      'Client 8': { scores: [4, 3, 4], last: '1 day ago' },
    },
  },
}
