import { labels } from '../content/site'

// The job a product follows, in order. A solid point is in the prototype. A hollow one is planned.
export function Path({ steps }) {
  return (
    <ol className="path">
      {steps.map(({ title, body, now, separate }) => (
        <li key={title} className={now || separate ? 'step step--now' : 'step'}>
          <h3>{title}</h3>
          <div>
            <p>{body}</p>
            <p className="when">
              {now ? labels.now : separate ? labels.separate : labels.planned}
            </p>
          </div>
        </li>
      ))}
    </ol>
  )
}
