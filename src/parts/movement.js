/** True when things may follow the cursor: a mouse, a wide screen, and no "reduce motion" setting. */
export const mayFollowCursor = () =>
  matchMedia('(hover: hover) and (pointer: fine) and (min-width: 761px) and (prefers-reduced-motion: no-preference)').matches
