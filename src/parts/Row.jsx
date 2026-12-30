import { labels } from '../content/site'
import { Mark } from './Marks'

export function Status({ children }) {
  return <span className="status">{children}</span>
}

/** The line that names a product: what it's called, who it's for, how far along it is. */
export function Name({ product }) {
  return (
    <p className="name">
      <strong>{product.name}</strong> <span>{labels.forWhom(product.for)}</span> <Status>{product.status}</Status>
    </p>
  )
}

/** A ruled list. Put Rows inside. */
export function Rows({ children }) {
  return <div className="rows">{children}</div>
}

/** One line: a title and a sentence, with a number, mark or status if there is one. */
export function Row({ number, mark, title, body, status }) {
  return (
    <div className="row">
      <h3>
        {mark && <Mark name={mark} />}
        {number && <span className="number">{number}</span>} {title}
      </h3>
      <p>{body}</p>
      {status && <Status>{status}</Status>}
    </div>
  )
}
