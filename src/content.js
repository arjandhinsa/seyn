/* ---------------------------------------------------------------
 * SEYN — everything you'll want to edit lives in this file.
 * Pages read from here; you shouldn't need to touch App.jsx.
 * -------------------------------------------------------------*/

/* ---- APPS -------------------------------------------------- */

export const APPS = [
  {
    key: 'seynsei',
    name: 'SEYNSEI',
    tagline: 'Social confidence coach',
    status: 'Research',
    body:
      'Small real-world confidence challenges, graded from a moment of eye contact to the conversations you avoid. Rate the anxiety before and after, and talk it through with a calm, CBT-informed coach.',
    link: { href: 'https://github.com/arjandhinsa/seynsei', label: 'View on GitHub →' },
    sub: {
      name: 'The SEYNSEI judge',
      body:
        'An evaluation system that grades every coaching conversation, so the coach can be trusted to help rather than just talk.',
      link: null, // { href: '...', label: 'Read about the judge →' }
      soon: 'Coming soon',
    },
  },
  {
    key: 'screyn',
    name: 'SCREYN',
    tagline: 'Property deal analyser',
    status: 'In progress',
    body:
      'Buy-to-let or buy-to-flip? Put in a property and see both paths side by side: rental yield against resale profit, with EPC upgrade costs counted in.',
    link: { href: 'https://github.com/arjandhinsa/screyn', label: 'View on GitHub →' },
  },
  {
    key: 'recyn',
    name: 'RECYN',
    tagline: 'Recall for appointment-based businesses',
    status: 'In progress',
    body:
      'Finds the clients who are about to drift away, and tells you who to call first. No two appointment businesses work the same way, so RECYN comes in versions built for each.',
    verticals: ['Optical', 'More to come'],
    link: { href: 'https://github.com/arjandhinsa/recall-engine', label: 'View on GitHub →' },
  },
]

/* ---- ABOUT (the About page) ---------------------------------
 * Write your own words over the [ brackets ]. Any string that
 * starts with "[" is shown in the placeholder style, so you can
 * see at a glance what's still unwritten.
 * -----------------------------------------------------------*/

export const ABOUT = {
  opening: 'Everyone wants to be seyn. Everyone needs to be seyn.',
  essay: [
    '[ Paragraph one: what SEYN is, and why it exists. ]',
    '[ Paragraph two: being seen as your authentic self. ]',
    '[ Paragraph three: why systems, property and marketing. ]',
    '[ Paragraph four: the mission, to make the whole world seyn. ]',
  ],
  principles: [
    { no: 'I', title: '[ Principle ]', body: '[ One or two lines. ]' },
    { no: 'II', title: '[ Principle ]', body: '[ One or two lines. ]' },
    { no: 'III', title: '[ Principle ]', body: '[ One or two lines. ]' },
    { no: 'IV', title: '[ Principle ]', body: '[ One or two lines. ]' },
    { no: 'V', title: '[ Principle ]', body: '[ One or two lines. ]' },
  ],
}

/* ---- CONTACT ------------------------------------------------
 * Where every "Book a call" button goes. Swap the href for your
 * email (mailto:you@seyn.co.uk) or a booking link when you have one.
 * -----------------------------------------------------------*/

export const CONTACT = {
  href: 'mailto:hello@seyn.co.uk?subject=15-minute%20call',
  email: 'hello@seyn.co.uk',
  label: 'Book a 15-minute call',
}

/* ---- DIVISIONS ---------------------------------------------
 * The three parts of SEYN. Each one gets its own page
 * (/systems, /property, /marketing) built from this list.
 * `products` pulls cards from APPS above by key.
 * -----------------------------------------------------------*/

export const DIVISIONS = [
  {
    key: 'systems',
    idx: 'I.',
    name: 'Systems',
    to: '/systems',
    tag: 'automation',
    blurb: 'AI and automation for businesses. Bring customers back, cut the admin, see where the money is.',
    eyebrow: 'SEYN Systems',
    status: 'taking clients',
    intro:
      'AI and automation for small and mid-sized businesses. We build the systems that bring customers back, take the admin off your plate, and show you where the money is.',
    services: [
      { title: 'Recall and retention', body: 'Find the customers who are drifting away, and know who to contact first.' },
      { title: 'Booking and follow-up', body: 'Reminders, rebooking and follow-ups that run without anyone chasing them.' },
      { title: 'Admin automation', body: 'The repetitive work your team does every day, done automatically.' },
      { title: 'Reporting', body: 'Simple dashboards that show what is working and what is not.' },
    ],
    forWho:
      'Appointment-based businesses first: opticians, dentists, physios, vets, clinics and salons.',
    workTitle: 'Built in-house',
    workEyebrow: 'products and research',
    products: ['recyn', 'seynsei'],
  },
  {
    key: 'property',
    idx: 'II.',
    name: 'Property',
    to: '/property',
    tag: 'real assets',
    blurb: 'Deal analysis for investors and landlords. Every deal run through the numbers before you commit.',
    eyebrow: 'SEYN Property',
    status: 'analysis and consulting',
    intro:
      'Property deal analysis for investors and landlords. Every deal run through the numbers before you commit: what it costs, what it earns, and whether to hold it or sell it.',
    services: [
      { title: 'Deal analysis', body: 'Purchase price, stamp duty, fees and refurb, all counted before you make an offer.' },
      { title: 'Let or flip', body: 'Rental yield against resale profit, side by side, so the decision is clear.' },
      { title: 'EPC upgrades', body: 'The cost of bringing a property up to standard, counted in from the start.' },
      { title: 'Portfolio review', body: 'How your existing properties are performing, and what to do next.' },
    ],
    forWho: 'Buy-to-let landlords, new investors and small developers.',
    note:
      'SEYN Property provides analysis and consultancy only. We do not act as an estate agent or source deals for clients.',
    workTitle: 'The engine',
    workEyebrow: 'used on every deal',
    products: ['screyn'],
  },
  {
    key: 'marketing',
    idx: 'III.',
    name: 'Marketing',
    to: '/marketing',
    tag: 'growth',
    blurb: 'Growth systems for small and mid-sized businesses and artists. A plan, a system, and the data to prove it.',
    eyebrow: 'SEYN Marketing',
    status: 'in the lab',
    intro:
      'Growth systems for small and mid-sized businesses and independent artists. A clear plan, a posting system that runs, and the data to show what actually grows.',
    services: [
      { title: 'Content systems', body: 'A repeatable plan for what to post, when, and why.' },
      { title: 'Launches and releases', body: 'Product launches, singles and album rollouts, planned week by week.' },
      { title: 'Growth tracking', body: 'What is reaching people, what is converting, and what to drop.' },
      { title: 'Creative direction', body: 'One consistent look and voice across everything you put out.' },
    ],
    forWho: 'Small and mid-sized businesses, and independent artists.',
    workTitle: 'The lab',
    workEyebrow: 'tested on our own work first',
    products: [],
    lab: {
      mark: 'marketing',
      name: 'The SEYN lab',
      tagline: 'Tested on our own releases',
      status: 'In the lab',
      body:
        "Every method SEYN Marketing offers is tested on SEYN's own music first: release plans, content systems and growth tracking, with the numbers shared. Client work opens once the results are in.",
      footer: 'Results coming soon',
    },
  },
]

// Not shown on the site for now. Capital goes back on the home page
// (as row IV.) once SEYN has reached that scale.
export const LATER = {
  idx: 'IV.',
  name: 'Capital',
  blurb: 'Where it all leads: investing in the businesses and property we understand best.',
  tag: 'later',
}
