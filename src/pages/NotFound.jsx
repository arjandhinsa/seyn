import { notFound } from '../content/site'
import { Button } from '../parts/Button'
import { plain } from '../parts/Words'

export function NotFound() {
  return (
    <section className="hero wrap">
      <h1>
        {plain(notFound.heading)}
      </h1>
      <p className="lead">{notFound.text}</p>
      <div className="buttons">
        <Button href="/" solid>
          {notFound.button}
        </Button>
      </div>
    </section>
  )
}
