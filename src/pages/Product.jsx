import { labels } from '../content/site'
import { Band } from '../parts/Band'
import { Path } from '../parts/Path'
import { Still } from '../parts/Puzzle'
import { Name } from '../parts/Row'
import { plain, Words } from '../parts/Words'

/** One thing on the dark stage, with a short label if there are several. */
function Part({ label, children }) {
  return (
    <div className="part">
      {label && <h2>{label}</h2>}
      {children}
    </div>
  )
}

// Every product page. The words come from src/content/products.js.
export function Product({ product }) {
  const { puzzle, stages = [], question, intro, pathHeading, path, shot, checks, asks, going, limits, help, band } = product
  return (
    <>
      <section className="hero wrap">
        <Name product={product} />
        <h1>{plain(question)}</h1>
        <p className="lead">{intro}</p>
      </section>

      {puzzle && (
        <section className="stage">
          <Part label={stages[0]}>
            <Still name={puzzle} />
          </Part>
          {shot && (
            <Part label={stages[1]}>
              <figure className="real" data-example>
                <img src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} loading="lazy" />
                <figcaption>{shot.caption}</figcaption>
              </figure>
            </Part>
          )}
        </section>
      )}

      {checks && (
        <section className="section wrap">
          <h2>{checks.heading}</h2>
          <ul className="checks">
            {checks.list.map((check) => (
              <li key={check}>{check}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="section wrap">
        <h2>{pathHeading}</h2>
        <Path steps={path} />
      </section>

      <section className="section wrap">
        <h2>{labels.going}</h2>
        <div>
          <p className="planned">{labels.goingNote}</p>
          <p className="limits">{going}</p>
        </div>
      </section>

      <section className="section wrap">
        <h2>{labels.doesnt}</h2>
        <div>
          <p className="limits">{limits}</p>
          {help && (
            <p className="help">
              <Words>{help}</Words>
            </p>
          )}
        </div>
      </section>

      {asks?.map(({ heading, text, link }) => (
        <section className="section wrap" key={heading}>
          <h2>{heading}</h2>
          <div>
            <p className="limits">{text}</p>
            <a className="more" href={link.href}>
              {link.label}
            </a>
          </div>
        </section>
      ))}

      <Band {...band} forms={[{ href: band.href, label: labels.tellUs }]} />
    </>
  )
}
