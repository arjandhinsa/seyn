import { useState } from 'react'
import { puzzles, shared } from '../content/puzzles'

// Every puzzle works the same way: look, tap your answer or press "Show me", see what the prototype says and why, try another.
// The words and answers are in src/content/puzzles.js.

/** One line of a list. It's a button in a puzzle, and plain on a product's page. */
function Line({ className, pick, children }) {
  return pick ? <button type="button" className={className} onClick={pick}>{children}</button> : <div className={className}>{children}</div>
}

function Orders({ words, round, done, pick }) {
  return (
    <>
      <div className="line-row line-row--order line-head">
        {words.columns.map((column, i) => (
          <span className={`col-${i}`} key={column}>{column}</span>
        ))}
      </div>
      <ul className="lines lines--close">
        {round.orders.map((o) => {
          const lit = done && o.number === round.answer
          const cells = [o.number, o.lens, o.right, o.left, o.add, o.apart, lit ? words.missing : o.height]
          return (
            <li key={o.number} className={lit ? 'line-lit' : undefined}>
              <Line className="line-row line-row--order" pick={pick && (() => pick(o.number))}>
                {cells.map((cell, i) => (
                  <span className={i ? `col-${i}` : 'col-0 line-name'} key={i}>{cell} </span>
                ))}
              </Line>
              {lit && <p className="line-why">{words.why}</p>}
            </li>
          )
        })}
      </ul>
    </>
  )
}

function Spark({ scores }) {
  const points = scores.filter(Number.isFinite).map((s, i) => [6 + i * 34, 40 - s * 4])
  const [x, y] = points.at(-1)
  return (
    <svg className="spark" viewBox="0 0 80 44" aria-hidden="true">
      <polyline points={points.join(' ')} />
      <circle cx={x} cy={y} r="4" />
    </svg>
  )
}

function Clients({ words, round, done, pick }) {
  return (
    <ul className="lines">
      {(done ? round.order : round.rows).map((name, i) => {
        const { scores, last, flag, why } = words.people[name]
        const lit = done && i === 0
        return (
          <li key={name} className={lit ? 'line-lit' : undefined}>
            <Line className="line-row line-row--client" pick={pick && (() => pick(name))}>
              <span className="line-name">
                {name}
                {done && flag && <small>{flag}</small>}
              </span>
              <Spark scores={scores} />
              <span className="line-scores">{scores.join(', ')}</span>
              <span className="line-last">{last}</span>
            </Line>
            {lit && <p className="line-why">{why}</p>}
          </li>
        )
      })}
    </ul>
  )
}

const BODIES = { orders: Orders, clients: Clients }

/** What the puzzle says under its question: the task, then why not, then the answer. */
function line(words, round, picked, done, answer) {
  const { kind } = words
  if (done) {
    if (kind === 'clients') return picked === answer ? words.found(answer) : words.shown(answer)
    return picked === answer ? words.found : words.shown
  }
  if (!picked) return words.task
  if (kind === 'clients') return words.miss(picked, words.people[picked].flag)
  return words.miss(round.orders.find((o) => o.number === picked))
}

/** The finished screen, for a product's own page. Nothing to play: the puzzles are only on the homepage. */
export function Still({ name }) {
  const words = puzzles[name]
  const Body = BODIES[words.kind]
  return (
    <figure className="puzzle puzzle--still" data-example data-still={name}>
      <Body words={words} round={words.rounds[0]} done />
      <figcaption>{words.note}</figcaption>
    </figure>
  )
}

export function Puzzle({ name }) {
  const words = puzzles[name]
  const [number, setNumber] = useState(0)
  const [picked, setPicked] = useState(null)
  const [done, setDone] = useState(false)
  const round = words.rounds[number]
  const answer = round.answer ?? round.order[0]
  const Body = BODIES[words.kind]

  const pick = (choice) => {
    if (done) return
    setPicked(choice)
    if (choice === answer) setDone(true)
  }
  const show = () => {
    setPicked(null)
    setDone(true)
  }
  const next = () => {
    setNumber((number + 1) % words.rounds.length)
    setPicked(null)
    setDone(false)
  }

  return (
    <figure className="puzzle" data-example data-puzzle={name}>
      <p className="puzzle-question">{words.question}</p>
      <p className="puzzle-line" role="status">{line(words, round, picked, done, answer)}</p>
      <Body words={words} round={round} done={done} pick={pick} />
      <div className="buttons">
        <button className="btn" onClick={done ? next : show}>
          {done ? words.next : shared.show}
        </button>
      </div>
      <figcaption>{words.note}</figcaption>
    </figure>
  )
}
