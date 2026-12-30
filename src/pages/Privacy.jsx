import { heading, office, sections, updated } from '../content/privacy'
import { officeForNow } from '../content/site'
import { plain, Words } from '../parts/Words'

export function Privacy() {
  const all = officeForNow ? [...sections, office(officeForNow)] : sections
  return (
    <section className="hero wrap">
      <h1>
        {plain(heading)}
      </h1>
      <div className="policy">
        {all.map(({ title, body }) => (
          <div key={title}>
            <h2>{title}</h2>
            <p>
              <Words>{body}</Words>
            </p>
          </div>
        ))}
      </div>
      <p className="note">{updated}</p>
    </section>
  )
}
