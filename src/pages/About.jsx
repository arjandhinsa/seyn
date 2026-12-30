import { heading, opening, paragraphs, principles, principlesHeading } from '../content/about'
import { band } from '../content/home'
import { Band } from '../parts/Band'
import { Row, Rows } from '../parts/Row'
import { plain } from '../parts/Words'

export function About() {
  return (
    <>
      <section className="hero wrap">
        <h1>
          {plain(heading)}
        </h1>
        <div className="story">
          <p className="opening">{opening}</p>
          <div className="essay">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap">
        <h2>
          {plain(principlesHeading)}
        </h2>
        <Rows>
          {principles.map(({ no, ...principle }) => (
            <Row number={no} {...principle} key={no} />
          ))}
        </Rows>
      </section>

      <Band {...band} />
    </>
  )
}
