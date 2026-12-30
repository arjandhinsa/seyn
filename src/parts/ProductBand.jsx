import { labels } from '../content/site'
import { Mark } from './Marks'
import { Puzzle } from './Puzzle'

/** A product on the homepage: a screen of its own, with its name, something to try, what the prototype does today . */
export function ProductBand({ product, dark, flip }) {
  const { slug, name, mark, puzzle, now, does = [] } = product
  return (
    <section className={['product', dark && 'product--dark', flip && 'product--flip'].filter(Boolean).join(' ')} id={slug}>
      <div className="wrap">
        {/* A longer name is set smaller, so it always fits on one line. */}
        <h2 style={{ '--letters': name.length }}>
          <Mark name={mark} />
          {name}
        </h2>
        <div className="product-draw">
          {puzzle ? <Puzzle name={puzzle} /> : <div className="big-mark"><Mark name={mark} /></div>}
        </div>
        <div className="product-words">
          <p className="for">{labels.forWhom(product.for)}</p>
          <dl>
            <dt>{labels.today}</dt>
            <dd>
              <p className="now">{now}</p>
              <ul className="does">
                {does.map((one) => (
                  <li key={one}>{one}</li>
                ))}
              </ul>
            </dd>
          </dl>
          <a className="more" href={`/${slug}`}>
            {labels.more(name)}
          </a>
        </div>
      </div>
    </section>
  )
}
