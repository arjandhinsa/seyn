# Notes

30 December 2026.

## The look

It goes back to the early version (`../old-websites/site-claude`), which Arjan preferred, with the better words and forms made since. Later versions had more explaining in small text and cards, and felt less confident. See `../old-websites/site-options/WHY-WORSE.md`.

- **Two colours:** pale glass and deep green. The site opens and closes on green, and the products take turns
- **One heavy sans.** The serif is only for "Have you seyn it?" and "Be seyn."
- **One idea to a screen.** No cards, shadows, rounded corners or small tables
- **When something needs adding, take something else away.** Don't add small text

## The words

- "Prototypes, made-up data, none in real use yet" is said once on the homepage, not on every product. Each product's page has its own limits
- SEYNSEI's page says "It's only been tried with made-up clients. Clinical and regulatory checks come before any real client uses it." Don't say testing is under way until it is
- What the prototype says, on OPTISEYN's page, is a real picture of the panel. "Everything the prototype does today" comes from each prototype's `USING.md` and code
- **The site only says OPTISEYN.** It's the whole system for opticians. DISPENSEYN is still the family above it, for other trades later, but it's parked and never mentioned: one space at a time. The page is `/optiseyn`, and the old `/dispenseyn` address leads to it
- **The site is health only: opticians and therapists.** SCREYN is Richmond Hill's own internal property tool, a different business, so it isn't here. The last version of the site with SCREYN on it, page and puzzle included, is in `../old-websites/site-with-screyn`. Its Tally form is still live, but nothing links to it. The old `/screyn` address leads to the homepage
- Suggesting lenses comes before checking the order. Arjan sees it as the better half
- **Each product has its own puzzle, on the homepage only.** On a product's own page they looked unprofessional, so it shows the finished screen. The clients are the made-up ones in the prototypes, and so are the answers. SEYNSEI's client with a worrying note is left out: it isn't something to make a game of
- **There's no lens-picking puzzle.** The prototype's rules are too simple: a first varifocal starts in the middle of the range. Find out how opticians really choose, improve the rules, then think again
- Where each product is going is only on its own page
- "Bring patients back" is marked "Separate demo", because it is one
- RECYN and vets, pharmacies, dentists and small businesses aren't on the site. They're still the plan
- No lens brand names: they belong to their makers

## Still to do

1. **Give SEYN a permanent registered office,** then put it in `src/content/site.js` and clear `VITE_REGISTERED_OFFICE` in Vercel. Never put a home address in the code
2. **Look at it in Safari and on a real phone.** Only Chromium was tested
3. **Read the orders and the list of checks as an optical assistant.** Is anything daft or missing?
4. Check the line about the earlier SEYNSEI app on the privacy page
5. The privacy page doesn't say how long you keep form replies. Decide, then add it
6. "None is in real use yet" stops being true the day anyone uses one for real. Change it then
7. When the prototype's panel changes, take a new picture
