import { heading, sections, updated } from '../content/privacy'
import { plain, Words } from '../parts/Words'

export function Privacy() {
  return (
    <section className="hero wrap">
      <h1>
        {plain(heading)}
      </h1>
      <div className="policy">
        {sections.map(({ title, body }) => (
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
