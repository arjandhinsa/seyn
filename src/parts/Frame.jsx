import { labels } from '../content/site'
import { Footer } from './Footer'
import { Nav } from './Nav'

// What every page sits in: the menu above, the footer below.
export function Frame({ route }) {
  const { page: Page, path, product } = route
  return (
    <>
      <a className="skip" href="#main">
        {labels.skip}
      </a>
      <Nav path={path} />
      <main id="main" tabIndex={-1}>
        <Page product={product} />
      </main>
      <Footer />
    </>
  )
}
