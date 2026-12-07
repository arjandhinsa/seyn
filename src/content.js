/* ---------------------------------------------------------------
 * SEYN — everything you'll want to edit lives in this file.
 * Pages read from here; you shouldn't need to touch App.jsx.
 * -------------------------------------------------------------*/

/* ---- HOME --------------------------------------------------- */

export const HOME = {
  line: 'Easier, then better.',
  sub: 'Tools for the time between appointments.',
  // What's been made and what's coming. Leave `to` off a slot to
  // keep it unnamed and unlinked.
  slots: [
    {
      idx: 'I.',
      name: 'SEYNSEI',
      blurb: 'Graduated exposure that keeps working between sessions.',
      tag: 'in development',
      to: '/seynsei',
    },
    {
      idx: 'II.',
      name: '—',
      blurb: 'Next, between appointments.',
      tag: '2027',
    },
  ],
  proof: 'Every tool is tested before it ships.',
}

/* ---- SEYNSEI page ------------------------------------------- */

export const SEYNSEI = {
  status: 'in development',
  headline: 'Exposure works when it is practised. Between sessions, it rarely is.',
  intro:
    'SEYNSEI makes graduated exposure easier to set and easier to do between sessions, then better.',
  features: [
    { title: 'Personal', body: 'A graded plan built around what each person avoids.' },
    { title: 'Adaptive', body: 'Steps up at their pace, as their anxiety comes down.' },
    { title: 'Safe', body: 'Every step checked before it reaches anyone.' },
  ],
  pilot: 'In research. Looking for therapists who use exposure to pilot it.',
  note: 'SEYNSEI supports therapy; it does not replace it.',
}

/* ---- REGISTER INTEREST ---------------------------------------
 * Paste your Tally form link into href. Until then the button
 * falls back to an email.
 * Suggested Tally questions:
 *   1. Email (required)
 *   2. I am... therapist / looking for support / other (required)
 *   3. How do you set and track exposure between sessions now? (optional)
 * -----------------------------------------------------------*/

export const INTEREST = {
  href: 'https://tally.so/r/PR6Eqd',
  label: 'Register interest',
  privacy: "We'll only use your details to tell you about SEYNSEI. No spam, unsubscribe any time.",
}

/* ---- ABOUT (the About page) ---------------------------------
 * Any string that starts with "[" is shown in the placeholder
 * style, so you can see at a glance what's still unwritten.
 * -----------------------------------------------------------*/

export const ABOUT = {
  opening: 'Easier, then better.',
  essay: [
    'Most of the work in any appointment-based service happens in the gaps: between sessions, between visits, between one check-up and the next. That time is where people drift, forget, or quietly stop. SEYN builds for it.',
    'Easier comes first: take away the friction that stops the work happening at all. Better comes next: make what is left fit the person, so the time between appointments actually moves them forward.',
    'SEYN began as postgraduate research into how to tell whether a therapy chatbot is actually safe and helpful. That question, how do you know it works?, is the one SEYN asks of everything it builds.',
    'Mental health comes first, because that is where the gap matters most. The mission is to make the whole world seyn.',
  ],
  principles: [
    { no: 'I', title: 'Easier, then better', body: 'Remove the friction first, then make what remains fit the person.' },
    { no: 'II', title: 'Proof before promises', body: 'Every tool is evaluated before it ships, and shown to work before we say it does.' },
    { no: 'III', title: 'Empathy first', body: 'Every tool starts from the person it serves.' },
    { no: 'IV', title: "Don't settle for fine", body: 'Fine is a ceiling. We build for better.' },
  ],
}

/* ---- CONTACT ------------------------------------------------ */

export const CONTACT = {
  href: 'mailto:hello@seyn.co.uk?subject=Enquiry',
  email: 'hello@seyn.co.uk',
  label: 'Get in touch',
}
