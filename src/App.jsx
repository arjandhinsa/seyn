import { useEffect, useRef, useState } from 'react'
import './App.css'
import {
  APPS,
  LISTENING_PLAYLIST,
  PHILOSOPHY,
  SONGS,
  SONG_STATUS,
} from './content'

/* ---------------------------------------------------------------
 * Tiny router — no dependency. Pages live at /, /music, /apps,
 * /about. vercel.json rewrites every path to index.html.
 * -------------------------------------------------------------*/

const PAGES = {
  '/': { title: 'SEYN — be seyn', Page: Home },
  '/music': { title: 'Music — SEYN', Page: Music },
  '/apps': { title: 'Apps — SEYN', Page: Apps },
  '/about': { title: 'Philosophy — SEYN', Page: About },
}

function usePath() {
  const [path, setPath] = useState(window.location.pathname)
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  return path.replace(/\/+$/, '') || '/'
}

function Link({ to, children, ...rest }) {
  const onClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to)
      window.dispatchEvent(new PopStateEvent('popstate'))
    }
    window.scrollTo({ top: 0 })
  }
  return (
    <a href={to} onClick={onClick} {...rest}>
      {children}
    </a>
  )
}

const isPlaceholder = (s) => typeof s === 'string' && s.trim().startsWith('[')

function Text({ as: Tag = 'p', children, className = '' }) {
  const ph = isPlaceholder(children)
  return <Tag className={`${className}${ph ? ' placeholder' : ''}`}>{children}</Tag>
}

/* ---------------------------------------------------------------
 * Pieces
 * -------------------------------------------------------------*/

function Eye() {
  const eyeRef = useRef(null)
  const pupilRef = useRef(null)
  const glintRef = useRef(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = null
    const onMove = (e) => {
      if (raf || !eyeRef.current) return
      raf = requestAnimationFrame(() => {
        if (!eyeRef.current) return (raf = null)
        const r = eyeRef.current.getBoundingClientRect()
        const dx = e.clientX - (r.left + r.width / 2)
        const dy = e.clientY - (r.top + r.height / 2)
        const ang = Math.atan2(dy, dx)
        const dist = Math.min(14, Math.hypot(dx, dy) / 40)
        const px = 60 + Math.cos(ang) * dist
        const py = 33 + Math.sin(ang) * dist * 0.55
        pupilRef.current.setAttribute('cx', px)
        pupilRef.current.setAttribute('cy', py)
        glintRef.current.setAttribute('cx', px + 4)
        glintRef.current.setAttribute('cy', py - 4)
        raf = null
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div className="eye" aria-hidden="true" ref={eyeRef}>
      <svg viewBox="0 0 120 66">
        <g className="lid">
          <path
            d="M4 33 C 26 8, 94 8, 116 33 C 94 58, 26 58, 4 33 Z"
            fill="none"
            stroke="#1A1512"
            strokeWidth="2"
          />
          <circle ref={pupilRef} cx="60" cy="33" r="11" fill="#407373" />
          <circle ref={glintRef} cx="64" cy="29" r="3" fill="#F4F2EC" />
        </g>
      </svg>
    </div>
  )
}

const MARK = { stroke: '#6FA3A3', strokeLinecap: 'round', strokeLinejoin: 'round' }

const MARKS = {
  // the existing Seynsei mark
  seynsei: (
    <>
      <path d="M50 15 A28 28 0 1 0 60 45" {...MARK} strokeWidth="7" />
      <circle cx="36" cy="36" r="7.5" fill="#6FA3A3" />
    </>
  ),
  // a house with a split path: hold or sell
  screyn: (
    <>
      <path d="M12 34 L36 14 L60 34 V58 H12 Z" {...MARK} strokeWidth="5" />
      <path d="M36 58 V44 M36 44 L28 36 M36 44 L44 36" {...MARK} strokeWidth="4.5" />
    </>
  ),
  // a returning loop: recall
  recyn: (
    <>
      <path d="M58 36 A22 22 0 1 1 49 18" {...MARK} strokeWidth="7" />
      <path d="M44 10 L52 18 L43 25" {...MARK} strokeWidth="6" />
      <circle cx="36" cy="36" r="5" fill="#6FA3A3" />
    </>
  ),
}

function Mark({ name }) {
  return (
    <svg className="mark" viewBox="0 0 72 72" fill="none" aria-hidden="true">
      {MARKS[name]}
    </svg>
  )
}

function useReveals(dep) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((x) => {
          if (x.isIntersecting) {
            x.target.classList.add('in')
            io.unobserve(x.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    document.querySelectorAll('.rv:not(.in)').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}

function Band({ id, children }) {
  const bandRef = useRef(null)
  useEffect(() => {
    const band = bandRef.current
    if (!band) return
    const onMove = (e) => {
      const r = band.getBoundingClientRect()
      band.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%')
      band.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%')
    }
    band.addEventListener('mousemove', onMove)
    return () => band.removeEventListener('mousemove', onMove)
  }, [])
  return (
    <section className="band section" id={id} ref={bandRef}>
      <div className="beam" />
      <div className="wrap">{children}</div>
    </section>
  )
}

function Status({ label, live = false }) {
  return (
    <span className="status">
      <span className={`dot${live ? '' : ' dot--wip'}`} />
      {label}
    </span>
  )
}

function PageHero({ eyebrow, title, children }) {
  return (
    <header className="hero hero--page wrap">
      <div className="hero-meta eyebrow">
        <span>{eyebrow}</span>
        <span>SEYN</span>
      </div>
      <h1>{title}</h1>
      {children && <p className="sub">{children}</p>}
    </header>
  )
}

/* ---------------------------------------------------------------
 * Pages
 * -------------------------------------------------------------*/

const PILLARS = [
  {
    idx: 'I.',
    name: 'Music',
    to: '/music',
    blurb: 'ANIMA. Twenty-seven songs, released one at a time. Plus what SEYN is listening to.',
    tag: 'sound',
  },
  {
    idx: 'II.',
    name: 'Apps',
    to: '/apps',
    blurb: 'SEYNSEI, SCREYN and RECYN. Tools that help people and businesses see clearly.',
    tag: 'tools',
  },
  {
    idx: 'III.',
    name: 'Philosophy',
    to: '/about',
    blurb: 'The one idea underneath all of it.',
    tag: 'unity',
  },
]

function Home() {
  return (
    <>
      <header className="hero wrap" id="top">
        <div className="hero-meta eyebrow">
          <span>SEYN · music, apps, philosophy</span>
          <span>United Kingdom</span>
        </div>
        <h1>
          Be <span className="u">seyn</span>.
        </h1>
        <p className="sub">
          Everyone wants to be seen. Everyone needs to be. SEYN makes music and
          apps around one idea: being seen as your authentic self.
        </p>
        <div className="ctas">
          <Link className="btn btn--solid" to="/music">
            Hear the music
          </Link>
          <Link className="btn" to="/apps">
            See the apps
          </Link>
        </div>
        <Eye />
      </header>

      <section className="section wrap">
        <div className="sec-head rv">
          <h2>
            Three ways <em className="serif italic">in</em>
          </h2>
          <span className="eyebrow">one philosophy</span>
        </div>
        <div className="ledger rv">
          {PILLARS.map((p) => (
            <Link className="row row--link" to={p.to} key={p.to}>
              <span className="idx">{p.idx}</span>
              <h3>{p.name}</h3>
              <p>{p.blurb}</p>
              <span className="tag">{p.tag} →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section wrap about">
        <span className="eyebrow rv">The mission</span>
        <p className="rv big-line">
          Many forms. One philosophy. To make the whole world{' '}
          <em>seyn.</em>
        </p>
      </section>
    </>
  )
}

function Music() {
  const done = SONGS.filter((s) => s.status === 'out').length
  return (
    <>
      <PageHero eyebrow="Music · ANIMA" title={<>ANIMA<span className="dot-end">.</span></>}>
        {SONGS.length} songs. Production is finished and the vocals are being
        recorded now. Each song comes out as a single, in order, and then they
        come together as the record.
      </PageHero>

      <section className="section section--tight wrap" id="anima">
        <div className="sec-head rv">
          <h2>
            The <em className="serif italic">tracklist</em>
          </h2>
          <span className="eyebrow">
            {done} of {SONGS.length} out
          </span>
        </div>
        <div className="ledger rv">
          {SONGS.map((s) => {
            const out = s.status === 'out' && s.spotify
            return (
              <div className={`row song${out ? ' song--out' : ''}`} key={s.no}>
                <span className="idx">{s.no}</span>
                <h3 className={s.title ? '' : 'untitled'}>{s.title || 'Untitled'}</h3>
                <p>{SONG_STATUS[s.status]}</p>
                {out ? (
                  <a className="tag" href={s.spotify} target="_blank" rel="noopener noreferrer">
                    Spotify →
                  </a>
                ) : (
                  <span className="tag tag--muted">soon</span>
                )}
              </div>
            )
          })}
        </div>
      </section>

      <Band id="listening">
        <div className="sec-head rv">
          <h2>On rotation</h2>
          <span className="eyebrow">what SEYN is listening to</span>
        </div>
        <div className="rv">
          {LISTENING_PLAYLIST ? (
            <iframe
              className="playlist"
              title="SEYN on rotation — Spotify playlist"
              src={LISTENING_PLAYLIST.replace('open.spotify.com/', 'open.spotify.com/embed/')}
              loading="lazy"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            />
          ) : (
            <div className="card card--reserved">
              <h3>The playlist is coming.</h3>
              <p>A running list of what's on repeat while ANIMA gets finished.</p>
            </div>
          )}
        </div>
      </Band>
    </>
  )
}

function AppCard({ app }) {
  return (
    <div className="card">
      <Status label={app.status} />
      <Mark name={app.key} />
      <h3>{app.name}</h3>
      <div className="tagline">{app.tagline}</div>
      <p>{app.body}</p>

      {app.verticals && (
        <div className="chips">
          {app.verticals.map((v) => (
            <span key={v}>{v}</span>
          ))}
        </div>
      )}

      {app.sub && (
        <div className="sub-item">
          <div className="sub-head">
            <h4>{app.sub.name}</h4>
            {!app.sub.link && <span className="soon">{app.sub.soon}</span>}
          </div>
          <p>{app.sub.body}</p>
          {app.sub.link && (
            <a className="go" href={app.sub.link.href} target="_blank" rel="noopener noreferrer">
              {app.sub.link.label}
            </a>
          )}
        </div>
      )}

      {app.link ? (
        <a className="go" href={app.link.href} target="_blank" rel="noopener noreferrer">
          {app.link.label}
        </a>
      ) : (
        <span className="go go--muted">In the works</span>
      )}
    </div>
  )
}

function Apps() {
  return (
    <>
      <PageHero eyebrow="Apps · in progress" title={<>The <span className="u">apps</span>.</>}>
        Three tools, all being built and tested on real people before they're
        released. Each one is about helping someone see clearly: themselves,
        a deal, or the clients who are slipping away.
      </PageHero>

      <Band id="apps">
        <div className="sec-head rv">
          <h2>Being built</h2>
          <span className="eyebrow">{APPS.length} in progress</span>
        </div>
        <div className="cards cards--three rv">
          {APPS.map((a) => (
            <AppCard app={a} key={a.key} />
          ))}
        </div>
      </Band>
    </>
  )
}

function About() {
  const P = PHILOSOPHY
  return (
    <>
      <PageHero eyebrow="Philosophy · about SEYN" title={<>One <span className="u">philosophy</span>.</>} />

      <section className="section section--tight wrap about">
        <span className="eyebrow rv">Why SEYN exists</span>
        <Text className="rv big-line">{P.opening}</Text>
        <div className="essay rv">
          {P.essay.map((para, i) => (
            <Text key={i}>{para}</Text>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <div className="sec-head rv">
          <h2>
            The <em className="serif italic">principles</em>
          </h2>
          <span className="eyebrow">what SEYN believes</span>
        </div>
        <div className="ledger rv">
          {P.principles.map((p) => (
            <div className="row row--principle" key={p.no}>
              <span className="idx">{p.no}</span>
              <Text as="h3">{p.title}</Text>
              <Text>{p.body}</Text>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

/* ---------------------------------------------------------------
 * Shell
 * -------------------------------------------------------------*/

const NAV = [
  { to: '/music', label: 'Music' },
  { to: '/apps', label: 'Apps' },
  { to: '/about', label: 'Philosophy' },
]

function IgIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function App() {
  const path = usePath()
  const { title, Page } = PAGES[path] || PAGES['/']
  useReveals(path)

  useEffect(() => {
    document.title = title
  }, [title])

  return (
    <>
      <nav>
        <div className="wrap nav-in">
          <Link to="/" className="wordmark" aria-label="SEYN home">
            <img className="wordmark-eye" src="/favicon.svg" alt="SEYN" />
          </Link>
          <div className="nav-links">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} aria-current={path === n.to ? 'page' : undefined}>
                {n.label}
              </Link>
            ))}
            <a
              className="nav-ig"
              href="https://instagram.com/getseyn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SEYN on Instagram"
            >
              <IgIcon />
            </a>
          </div>
        </div>
      </nav>

      <main key={path}>
        <Page />
      </main>

      <footer className="wrap">
        <div className="foot">
          <div className="rv">
            <img className="foot-logo" src="/favicon.svg" alt="" aria-hidden="true" />
            <div className="big">
              Be <em>seyn.</em>
            </div>
          </div>
          <div className="foot-links rv">
            <a href="https://instagram.com/getseyn" target="_blank" rel="noopener noreferrer">
              @getseyn
            </a>{' '}
            · SEYN on Instagram
            <br />
            <a href="https://instagram.com/seynseiapp" target="_blank" rel="noopener noreferrer">
              @seynseiapp
            </a>{' '}
            · SEYNSEI on Instagram
          </div>
        </div>
        <div className="legal">
          <span>© 2026 SEYN Ltd. Registered in England.</span>
          <span>
            <a href="https://seynsei.seyn.co.uk/privacy.html">Privacy</a>
          </span>
        </div>
      </footer>
    </>
  )
}
