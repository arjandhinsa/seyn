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
  opening: 'Easier, then better.',
  essay: [
    'Everyone wants to be seyn. SEYN is a creative studio that makes the unfulfilling parts of life and work easier, then helps you make the rest better, and builds a community where everyone gets to be seen.',
    "Easier comes first. We automate the repetitive work that drains your time and attention. Better comes next. There's a lot to learn in and around that work, and the time we give back goes into something that grows you or your business. Easier on its own isn't the goal: free time with nothing new in it turns into boredom.",
    "Systems automates the processes that waste your time, then learns from the data they produce, so the same effort returns far more. Property puts the numbers in front of you before you commit to the biggest purchase most people ever make, so a deal is a decision, not a gamble. Marketing makes sure the right people see what you've built, because your work can solve someone else's problem only if they can find it. Wellbeing helps people feel at ease being seen at all, because none of the rest matters if you can't show up.",
    "The mission is to make the whole world seyn: to get good work, good businesses and good people in front of the ones who need them. What you see here is the outside. Work with us, and you'll see the rest.",
  ],
  principles: [
    { no: 'I', title: 'Easier, then better', body: 'Automate what drains you, then reinvest the time in what grows you.' },
    { no: 'II', title: 'Range is a strength', body: 'Many fields, worked on together, beat one thing done alone at all costs.' },
    { no: 'III', title: 'Empathy first', body: 'Every system starts from the person it serves.' },
    { no: 'IV', title: 'Proof before promises', body: "Every method is tested on our own work before it's offered for yours." },
    { no: 'V', title: "Don't settle for fine", body: 'Fine is a ceiling. We build for better.' },
  ],
}

/* ---- CONTACT ------------------------------------------------
 * Where every "Make an enquiry" button goes. Swap the href for your
 * email (mailto:you@seyn.co.uk) or a booking link when you have one.
 * -----------------------------------------------------------*/

export const CONTACT = {
  href: 'mailto:hello@seyn.co.uk?subject=Enquiry',
  email: 'hello@seyn.co.uk',
  label: 'Make an enquiry',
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
    workEyebrow: 'in pilot',
    products: ['recyn'],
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
      { title: 'Deal analysis', body: 'Price, stamp duty, fees and refurb, all counted before you make an offer.' },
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
    // Hero reads "Get seyn." (get seen) instead of "SEYN marketing."
    heroLead: 'Get',
    // Subject line on the enquiry email, so marketing enquiries are easy to spot
    enquirySubject: 'Get seyn',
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
      footer: 'Follow it on @getseyn',
      href: 'https://instagram.com/getseyn',
    },
  },
  {
    key: 'wellbeing',
    idx: 'IV.',
    name: 'Wellbeing',
    to: '/wellbeing',
    tag: 'people',
    blurb: 'Tools that help people feel at ease being seen. Small steps, a calm coach, and checks that keep it safe.',
    eyebrow: 'SEYN Wellbeing',
    status: 'in research',
    intro:
      'Tools that help people grow more comfortable being seen. Grounded in CBT, built with care, and checked properly before anything ships.',
    services: [
      { title: 'Graded challenges', body: 'Small real-world steps, from a moment of eye contact to the conversations you avoid.' },
      { title: 'Progress you can see', body: 'Rate the anxiety before and after each step, and watch it come down.' },
      { title: 'A calm coach', body: 'A CBT-informed coach to talk each step through, at your pace.' },
      { title: 'Checked for safety', body: 'Every coaching conversation is graded, so the coach can be trusted before it reaches you.' },
    ],
    forWho: 'Anyone who wants to feel more at ease being seen, starting with social confidence.',
    note:
      'SEYN Wellbeing tools are for self-help. They are not therapy and do not replace care from a qualified professional.',
    workTitle: 'Built in-house',
    workEyebrow: 'in research',
    enquirySubject: 'Wellbeing',
    products: ['seynsei'],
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
