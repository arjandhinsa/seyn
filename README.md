# SEYN website

Live at www.seyn.co.uk since 30 December 2026. Earlier versions are in `../old-websites`.

## Look at it

Double-click `Open site.command`. Your browser opens the site at `http://127.0.0.1:4183`. Keep the small window open while you look. If macOS blocks it, right-click it and choose Open.

## What's on the homepage

One idea to a screen.

1. "Have you seyn it?", with a button for each person that jumps to their own puzzle
2. OPTISEYN and SEYNSEI, a screen each: the name, its own puzzle and what the prototype does today
3. "When did it last go wrong?", with one button for each trade's form, then "Be seyn."

The puzzles are only on the homepage. Each product's page shows the finished screen, then its steps (built and planned), where it's going and what it doesn't do. OPTISEYN's page also shows what the real prototype says.

## Change things

```sh
npm install
npm run dev       # see changes as you make them
npm test          # 39 tests. First time: npx playwright install chromium
npm run og        # redraw the preview pictures after changing a heading or drawing
```

| To change | Go to |
|---|---|
| Any words | `src/content/` |
| A product, its homepage lines and its steps | `src/content/products.js`. One entry adds it everywhere |
| What's built and what's planned | The `path` list in `products.js`. Add `now: true` to a step once it's true |
| The picture of the prototype | `public/optiseyn-panel.webp`, and `shot` in `products.js` |
| The two puzzles: words, examples and answers | `src/content/puzzles.js`. Run a new example through the prototype first |
| The made-up glasses orders | `src/parts/orders.js` |
| Colours and typefaces | `src/styles/tokens.css` |
| Company number and address | `src/content/site.js`, for a permanent address. Until then, `VITE_REGISTERED_OFFICE` in Vercel's settings puts the current one on the privacy page only |
| A form's address | The `band` of that product in `products.js`, then `privacy.js` |

What was decided and what to check: [docs/NOTES.md](docs/NOTES.md)
