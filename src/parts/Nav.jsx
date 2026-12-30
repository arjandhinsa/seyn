import { products } from '../content/products'
import { labels, site } from '../content/site'

export function Nav({ path }) {
  const links = [...products.map((p) => ({ href: `/${p.slug}`, label: p.name })), { href: '/about', label: labels.about }]
  return (
    <header className={path === '/' ? 'top top--dark' : 'top'}>
      <nav className="wrap" aria-label={labels.menu}>
        <a className="logo" href="/" aria-label={labels.home}>
          <svg viewBox="0 0 72 48" fill="none" aria-hidden="true">
            <path d="M8 24 Q36 0 64 24 Q36 48 8 24 Z" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
            <circle cx="36" cy="24" r="9" fill="currentColor" />
          </svg>
          <span>{site.name}</span>
        </a>
        <ul>
          {links.map(({ href, label }) => (
            <li key={href}>
              <a href={href} aria-current={href === path ? 'page' : undefined}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
