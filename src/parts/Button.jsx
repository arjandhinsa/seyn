export function Button({ href, solid = false, children }) {
  return (
    <a className={solid ? 'btn btn--solid' : 'btn'} href={href}>
      {children}
    </a>
  )
}
