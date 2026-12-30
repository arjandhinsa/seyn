// The privacy page. Everything here must be true of the finished site.
// If the site changes (a form, analytics, a new host), change this too.

export const title = 'Privacy at SEYN'
export const description = 'What this website keeps about you: very little. No accounts, cookies or tracking.'

export const heading = '*Privacy*.'
export const updated = 'Last changed 30 December 2026.'

// Only shown while there's an address in Vercel's settings: see officeForNow in site.js.
export const office = (address) => ({ title: 'Company details', body: `SEYN Ltd. Registered in England and Wales, company number 16484405. Registered office: ${address}.` })

export const sections = [
  { title: 'This site', body: 'This site is run by SEYN Ltd. It has no accounts, cookies or tracking.' },
  { title: 'Hosting', body: "It's hosted by Vercel, which keeps basic technical logs." },
  { title: 'Email', body: 'If you email us, we have your email and use it to reply.' },
  {
    title: 'Our forms',
    body: "We have a form for [opticians](https://tally.so/r/2jLb1j) and one for [therapists](https://tally.so/r/PR6Eqd). Tally collects the answers for us. We use what you tell us to understand the problem. If you leave your name and email, we use them to reply to you about it, and nothing else. Please leave out anything about patients, clients or other people.",
  },
  {
    title: 'Your details',
    body: 'To see or delete what we hold, email [hello@seyn.co.uk](mailto:hello@seyn.co.uk?subject=Privacy).',
  },
  {
    title: 'Complaints',
    body: "You can complain to the [Information Commissioner's Office (ICO)](https://ico.org.uk/make-a-complaint/).",
  },
  {
    title: 'The SEYNSEI app',
    body: 'An earlier SEYNSEI app, for practising with social anxiety, is separate from the prototype on this site. It has its own policy: [SEYNSEI app privacy](https://seynsei.seyn.co.uk/privacy.html).',
  },
]
