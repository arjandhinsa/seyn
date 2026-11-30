/* ---------------------------------------------------------------
 * SEYN — everything you'll want to edit lives in this file.
 * Pages read from here; you shouldn't need to touch App.jsx.
 * -------------------------------------------------------------*/

/* ---- MUSIC ------------------------------------------------- */

// Paste the playlist's share link, e.g.
// 'https://open.spotify.com/playlist/37i9dQZF1DX...'
// Leave null to show the "playlist coming" placeholder.
export const LISTENING_PLAYLIST = null

// One object per song, in release order.
// title:   null shows "Untitled" until you name it
// status:  'vocals'   = production done, vocals pending
//          'recorded' = vocals done, not out yet
//          'out'      = released (add the spotify link)
// spotify: track link once it's out
// Need 28? Copy the last line and bump the number.
export const SONGS = [
  { no: '01', title: 'as above, so below', status: 'vocals', spotify: null },
  { no: '02', title: 'bone', status: 'vocals', spotify: null },
  { no: '03', title: 'cdg', status: 'vocals', spotify: null },
  { no: '04', title: 'checks', status: 'vocals', spotify: null },
  { no: '05', title: 'come here', status: 'vocals', spotify: null },
  { no: '06', title: 'crushing', status: 'vocals', spotify: null },
  { no: '07', title: 'dopamine', status: 'vocals', spotify: null },
  { no: '08', title: 'dream', status: 'vocals', spotify: null },
  { no: '09', title: 'fall', status: 'vocals', spotify: null },
  { no: '10', title: 'fated', status: 'vocals', spotify: null },
  { no: '11', title: 'h.o.e', status: 'vocals', spotify: null },
  { no: '12', title: 'home', status: 'vocals', spotify: null },
  { no: '13', title: 'i am that i am', status: 'vocals', spotify: null },
  { no: '14', title: 'i dont miss you', status: 'vocals', spotify: null },
  { no: '15', title: 'if you ask me', status: 'vocals', spotify: null },
  { no: '16', title: 'miss you\'s', status: 'vocals', spotify: null },
  { no: '17', title: 'myslf', status: 'vocals', spotify: null },
  { no: '18', title: 'palms', status: 'vocals', spotify: null },
  { no: '19', title: 'right left', status: 'vocals', spotify: null },
  { no: '20', title: 'see free', status: 'vocals', spotify: null },
  { no: '21', title: 'tell me a lie', status: 'vocals', spotify: null },
  { no: '22', title: 'the best i\'ve never had', status: 'vocals', spotify: null },
  { no: '23', title: 'two', status: 'vocals', spotify: null },
  { no: '24', title: 'unity', status: 'vocals', spotify: null },
  { no: '25', title: 'want 2 want 2', status: 'vocals', spotify: null },
  { no: '26', title: 'weak', status: 'vocals', spotify: null },
  { no: '27', title: 'tax free', status: 'vocals', spotify: null },
]

export const SONG_STATUS = {
  vocals: 'Vocals in progress',
  recorded: 'Coming soon',
  out: 'Out now',
}

/* ---- APPS -------------------------------------------------- */

export const APPS = [
  {
    key: 'seynsei',
    name: 'SEYNSEI',
    tagline: 'Social confidence coach',
    status: 'In progress',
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
    '[ Paragraph three: why music, why apps, why both. ]',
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
