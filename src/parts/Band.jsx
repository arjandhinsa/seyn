import { products } from '../content/products'
import { labels } from '../content/site'
import { Button } from './Button'
import { Eye } from './Eye'
import { plain } from './Words'

// One button for each trade, so nobody lands on a form meant for somebody else.
const everyForm = products.filter((p) => p.band.iam).map((p) => ({ href: p.band.href, label: p.band.iam }))

// The dark band that ends a page. The footer carries on from it.
export function Band({ heading, text, forms = everyForm }) {
  return (
    <section className="band">
      <div className="wrap">
        <div>
          <h2>{plain(heading)}</h2>
          <p className="lead">{text}</p>
          <div className="buttons">
            {forms.map(({ href, label }) => (
              <Button href={href} solid key={label}>
                {label}
              </Button>
            ))}
          </div>
          <p className="note">{labels.promise}</p>
        </div>
        <Eye />
      </div>
    </section>
  )
}
