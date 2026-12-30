// One small drawing per product, on a 72 by 72 square, in the text colour around it.
// The part with className="centre" moves slightly when its row is hovered.

const dot = (r) => <circle className="centre" cx="36" cy="36" r={r} fill="currentColor" stroke="none" />

const MARKS = {
  // a lens seen from the side, with light passing through the middle
  lens: (
    <>
      <path d="M36 8 C54 24 54 48 36 64 C18 48 18 24 36 8 Z" strokeWidth="6" />
      <path d="M6 36 H12 M60 36 H66" strokeWidth="6" />
      {dot(6)}
    </>
  ),
  // an open ring
  ring: (
    <>
      <path d="M50 15 A28 28 0 1 0 60 45" strokeWidth="7" />
      {dot(7.5)}
    </>
  ),
  // a house with a split path
  house: (
    <>
      <path d="M12 34 L36 14 L60 34 V58 H12 Z" strokeWidth="5" />
      <path className="centre" d="M36 58 V44 M36 44 L28 36 M36 44 L44 36" strokeWidth="4.5" />
    </>
  ),
  // a returning loop
  loop: (
    <>
      <path d="M58 36 A22 22 0 1 1 49 18" strokeWidth="7" />
      <path d="M44 10 L52 18 L43 25" strokeWidth="6" />
      {dot(5)}
    </>
  ),
}

export function Mark({ name }) {
  return (
    <svg className="mark" viewBox="0 0 72 72" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {MARKS[name]}
    </svg>
  )
}
