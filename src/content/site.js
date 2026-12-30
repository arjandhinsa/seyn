// Things that appear on every page: name, address, contact, company details, shared labels.
// The menu's products come from products.js.

export const site = {
  name: 'SEYN',
  url: 'https://www.seyn.co.uk',
  email: 'hello@seyn.co.uk',
  instagram: [
    { handle: '@getseyn', for: 'SEYN', href: 'https://instagram.com/getseyn' },
    { handle: '@seynseiapp', for: 'SEYNSEI', href: 'https://instagram.com/seynseiapp' },
  ],
}

// The footer shows each one once it's here. The build prints a warning while either is empty.
// The registered office is waiting for a new address. Never put a home address here.
export const company = {
  legalName: 'SEYN Ltd',
  registeredIn: 'England and Wales',
  companyNumber: '16484405',
  registeredOffice: '',
}

/** An email link, with the subject filled in. */
export const mail = (subject) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`

export const labels = {
  skip: 'Skip to the page',
  menu: 'Main menu',
  home: 'SEYN home',
  about: 'About',
  privacy: 'Privacy',
  tellUs: 'Tell us about it',
  promise: "Opens a short form. Name and email are optional.",
  forWhom: (people) => `For ${people.toLowerCase()}`,
  more: (name) => `More about ${name}`,
  now: 'In the prototype',
  planned: 'Planned',
  separate: 'Separate demo',
  today: 'The prototype today',
  going: "Where it's going",
  goingNote: 'Planned. None of this is built yet.',
  doesnt: "What it doesn't do",
}

export const footer = { line: 'Be *seyn*.' }

export const notFound = {
  title: "We can't see that page",
  description: "There's no page at this address.",
  heading: "We can't *see* that page.",
  text: 'It may have moved, or the address may be wrong.',
  button: 'Go to the homepage',
}
