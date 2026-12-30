import { hero } from '../content/home'
import { products } from '../content/products'
import { Eye } from './Eye'
import { Words } from './Words'

// The first screen. Everyone gets the same line, then a button to their own puzzle.
export function Opening() {
  return (
    <section className="opening-screen">
      <div className="wrap">
        <h1>
          <Words>{hero.heading}</Words>
        </h1>
        <div className="opening-foot">
          <div>
            <p className="lead">{hero.line}</p>
            <div className="buttons">
              {products.map(({ slug, band }) => (
                <a className="btn btn--solid" href={`#${slug}`} key={slug}>
                  {band.iam}
                </a>
              ))}
            </div>
            <p className="note">{hero.note}</p>
          </div>
          <Eye />
        </div>
      </div>
    </section>
  )
}
