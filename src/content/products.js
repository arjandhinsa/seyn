// Every product, in order. The menu, homepage, product pages, sitemap and
// preview pictures all read this list. To add a product, add an entry here
// and, if it needs its own drawing, a mark in src/parts/Marks.jsx.
//
// [Words](address) make a link.
//
// path: the job the product follows, in order.
//   now: true    the prototype does it today, on made-up examples. Without it, the step is shown as planned.
//   separate: true   it exists, but as a demo of its own.
//                Only mark a step `now` once it's true.
//
// shot: a real picture of the prototype, at the top of the page. checks: everything the prototype does today, for its page. Only what's built. asks: short blocks near the end.
// now: what the prototype does today, in one line, for the homepage. does: the same, as a short list. Only what's built.
// `going` is the full version, for its page.
// band: the end of its page. `href` is its own form, and `iam` is the button for it on the homepage.
// puzzle: the thing to try on the homepage. Its own page shows the same screen, finished, with nothing to play. See puzzles.js. stages: a label above each part on its page.

export const STATUSES = ['In development', 'In trial', 'Live']

export const products = [
  {
    slug: 'optiseyn', // the page's address: /optiseyn
    name: 'OPTISEYN',
    for: 'Opticians',
    question: 'Is this the right lens?',
    status: 'In development',
    mark: 'lens',
    puzzle: 'orders',
    stages: ['It checks every order', 'What it says'], // a label above each part, on its page
    now: 'Suggests lenses and says why. Then checks the order.',
    does: [
      'Suggests up to three lenses, with the price and why',
      'Asks quick questions to narrow them down',
      "Knows your shop's price list and shorthand",
      'Catches missing heights, PDs and adds',
      "Catches mono PDs that don't add up to the PD",
      "Catches a lens or price that doesn't match",
    ],
    // For search results and shared links. The status is added after it.
    summary: 'Software for opticians that suggests lenses, then checks the order before it goes.',
    intro:
      "Glasses get remade when something small is missed: a height, a big change in prescription, a lens that was never going to suit. OPTISEYN is being built to follow a pair of glasses all the way, from the eye test to the day the patient is due back. The prototype already suggests lenses, then checks the order before it goes.",
    pathHeading: 'It follows a pair of glasses.',
    path: [
      { title: 'Choose the lens', now: true, body: 'Suggests lenses the practice sells, with the price and the reason. Staff pick.' },
      { title: 'Check the order', now: true, body: "Reads each part as it's filled in. Stays quiet unless something is missing or doesn't fit. The prototype never types, changes or sends anything." },
      { title: 'Get it made', body: 'Will send the order once staff approve it, chase delays and tell the patient.' },
      { title: 'Learn from what comes back', body: 'Will record every remake and its cause, so the advice gets better.' },
      { title: 'Bring patients back', separate: true, body: 'Finds who is overdue and who to call first, on made-up data.' },
      { title: 'Run the practice', body: 'Will join up the diary, records, stock and NHS claims with everything above.' },
    ],
    // The prototype itself, with both heights left blank on its test case 4. Take a new picture if the panel changes.
    shot: {
      src: '/optiseyn-panel.webp',
      width: 1620,
      height: 590,
      alt: 'The prototype says: Check. Right height is missing. A varifocal needs both. Check. Left height is missing. A varifocal needs both.',
      caption: "What the prototype says about it. This is the real thing, reading a made-up order. It's a trial, and an optician still has to approve its limits.",
    },
    // From the prototype's own code and USING.md. Add one only once it's built.
    checks: {
      heading: 'Everything the prototype does today',
      list: [
        'Suggests up to three lenses the shop sells, with the price and why',
        'Asks a few quick questions, and changes the suggestions as you answer',
        "Reads the shop's own shorthand for lenses, and common typos",
        'Spots a missing height or PD',
        "Spots mono PDs that don't add up to the PD",
        'Spots a cylinder with no axis, or an axis with no cylinder',
        'Spots a varifocal or bifocal with no add',
        "Spots a lens that doesn't match the kind of glasses ordered",
        "Spots a price that doesn't match the shop's own list",
        'Estimates how thick the edges will be, roughly',
      ],
    },
    going: 'One system for the whole optical practice.',
    limits:
      "It isn't used on real orders yet. Its limits and lens rules still need checking by a registered dispensing optician, and it doesn't replace one.",
    asks: [
      {
        heading: 'Will it work with my system?',
        text: "The prototype runs beside a made-up order page. It hasn't been connected to a real practice system yet. It only reads, and nothing leaves the computer.",
        link: { href: 'https://tally.so/r/2jLb1j', label: 'Tell us which system you use' },
      },
      {
        heading: 'We need a registered dispensing optician to check our rules.',
        text: 'Is that you?',
        link: { href: 'https://tally.so/r/2jLb1j', label: 'Tell us' },
      },
    ],
    band: {
      heading: 'When did you last remake a pair?',
      text: 'Tell us what happened, and what would have helped.',
      iam: "I'm an optician",
      href: 'https://tally.so/r/2jLb1j',
    },
  },
  {
    slug: 'seynsei',
    name: 'SEYNSEI',
    for: 'Therapists',
    question: 'What happens between sessions?',
    status: 'In development',
    mark: 'ring',
    puzzle: 'clients',
    stages: ['It puts the client who needs you first'],
    now: 'Plans the homework, and shows which client needs you first.',
    does: [
      'Your limits: how hard, which topics, how many steps',
      'Suggested steps, inside those limits',
      'Approve, change or swap every one',
      "One step at a time for the client, with a tip if it's hard",
      'What they expected, beside what happened',
      "Who's stuck, struggling or ready to move up",
    ],
    summary: "Helps therapists set exposure homework, approve every step and see who's struggling.",
    intro:
      'Exposure homework is agreed in the room and done alone. SEYNSEI is being built to follow it from one session to the next, so the therapist knows what happened and who needs a hand.',
    pathHeading: 'It follows a week of homework.',
    path: [
      { title: 'Set the limits', now: true, body: "The therapist decides how hard it can get, and what's off the table." },
      { title: 'Suggest the steps', now: true, body: 'Suggests steps from a fixed list, inside those limits and at the right level.' },
      { title: 'Approve each one', now: true, body: 'The therapist keeps, changes or swaps every step. None reaches a client without a yes.' },
      { title: 'Client does it', now: true, body: 'The client sees one step at a time, with a tip if it gets hard, and can stop whenever they like.' },
      { title: 'See who needs you', now: true, body: 'Clients who are stuck, struggling or ready to move up come first.' },
      { title: 'Write new steps for each person', body: 'Will write new steps for each person, in place of the list. Still inside the limits and still approved.' },
      { title: 'Check every step twice', body: "An AI judge will review each step before the therapist does. It's still being built, and it isn't in the prototype." },
      { title: 'Go beyond exposure', body: 'Will cover other kinds of therapy homework, for psychologists and psychiatrists too.' },
    ],
    // From its USING.md, under "What works".
    checks: {
      heading: 'Everything the prototype does today',
      list: [
        'Puts the clients who need you first, with one line on why',
        'Shows what happened last time as soon as you open a client',
        'Suggests steps from a fixed list, inside your limits. One level easier after a spike',
        'Holds a step that goes over a limit, and says why',
        'Lets you approve, change, swap or remove each step, or write your own',
        "Shows the client one approved step at a time, with a tip if they're finding it hard",
        'Lets the client stop at any time, and thanks them the same either way',
        'Puts what they expected beside what happened',
        'Keeps a weekly streak, which you can change, pause or turn off',
        "Stops the exercise, shows help numbers and marks it urgent if a client's note matches its short list of worrying phrases. It will miss some, so it isn't a safety system",
        'Prints the plan',
      ],
    },
    going: 'Homework that fits each person and is checked before anyone sees it, with the therapist always in charge.',
    limits:
      "It's only been tried with made-up clients. Clinical and regulatory checks come before any real client uses it. It doesn't replace therapy.",
    help: 'Need help now? In the UK, call [111](tel:111) and choose the mental health option, or call Samaritans free on [116 123](tel:116123), day or night. In an emergency, call [999](tel:999).',
    band: {
      heading: 'Do you use exposure in your work?',
      text: 'Tell us how you set homework now, and what gets in the way.',
      iam: "I'm a therapist",
      href: 'https://tally.so/r/PR6Eqd',
    },
  },
]
