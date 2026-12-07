import { useEffect, useRef, useState } from 'react'
import './App.css'
import { HOME, SEYNSEI, INTEREST, ABOUT, CONTACT } from './content'

/* ---------------------------------------------------------------
 * Tiny router — no dependency. Pages live at /, /seynsei and
 * /about. Old division links (/systems etc.) go to /seynsei.
 * vercel.json rewrites every path to index.html.
 * -------------------------------------------------------------*/

const PAGES = {
  '/': { title: 'SEYN — be seyn', Page: Home },
  '/seynsei': { title: 'SEYNSEI — SEYN', Page: Seynsei },
  // old links from earlier versions of the site
  '/systems': { title: 'SEYNSEI — SEYN', Page: Seynsei },
  '/property': { title: 'SEYNSEI — SEYN', Page: Seynsei },
  '/wellbeing': { title: 'SEYNSEI — SEYN', Page: Seynsei },
  '/apps': { title: 'SEYNSEI — SEYN', Page: Seynsei },
  '/about': { title: 'About — SEYN', Page: About },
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
  // rising bars and a signal arc: growth
  marketing: (
    <>
      <path d="M16 58 V46 M30 58 V36 M44 58 V26" {...MARK} strokeWidth="6" />
      <path d="M50 14 A14 14 0 0 1 60 28" {...MARK} strokeWidth="4.5" />
      <circle cx="58" cy="44" r="5" fill="#6FA3A3" />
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

function CallButton({ solid = false, subject }) {
  const href = subject ? CONTACT.href.replace(/subject=[^&]*/, `subject=${encodeURIComponent(subject)}`) : CONTACT.href
  return (
    <a className={`btn${solid ? ' btn--solid' : ''}`} href={href}>
      {CONTACT.label}
    </a>
  )
}

function InterestButton({ solid = true }) {
  const href = INTEREST.href || 'mailto:hello@seyn.co.uk?subject=SEYNSEI%20interest'
  const external = href.startsWith('http')
  return (
    <a
      className={`btn${solid ? ' btn--solid' : ''}`}
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {INTEREST.label}
    </a>
  )
}

function Home() {
  return (
    <>
      <header className="hero wrap" id="top">
        <div className="hero-meta eyebrow">
          <span>SEYN</span>
          <span>United Kingdom</span>
        </div>
        <h1>
          Be <span className="u">seyn</span>.
        </h1>
        <p className="sub">
          <em>{HOME.line}</em> {HOME.sub}
        </p>
        <div className="ctas">
          <Link className="btn btn--solid" to="/seynsei">
            See SEYNSEI
          </Link>
          <Link className="btn" to="/about">
            About
          </Link>
        </div>
        <Eye />
      </header>

      <section className="section wrap">
        <div className="sec-head rv">
          <h2>
            Made, and <em className="serif italic">making</em>
          </h2>
          <span className="eyebrow">between appointments</span>
        </div>
        <div className="ledger rv">
          {HOME.slots.map((s) =>
            s.to ? (
              <Link className="row row--link" to={s.to} key={s.idx}>
                <span className="idx">{s.idx}</span>
                <h3>{s.name}</h3>
                <p>{s.blurb}</p>
                <span className="tag">{s.tag} →</span>
              </Link>
            ) : (
              <div className="row" key={s.idx}>
                <span className="idx">{s.idx}</span>
                <h3>{s.name}</h3>
                <p>{s.blurb}</p>
                <span className="tag">{s.tag}</span>
              </div>
            ),
          )}
        </div>
      </section>

      <section className="section wrap about">
        <span className="eyebrow rv">Proof before promises</span>
        <p className="rv big-line">{HOME.proof}</p>
      </section>
    </>
  )
}

function Seynsei() {
  const S = SEYNSEI
  return (
    <>
      <PageHero eyebrow={`SEYNSEI · ${S.status}`} title={<>SEYN<span className="u">SEI</span>.</>}>
        {S.intro}
      </PageHero>

      <section className="section section--tight wrap about">
        <p className="rv big-line">{S.headline}</p>
      </section>

      <section className="section section--tight wrap">
        <div className="ledger rv">
          {S.features.map((f, i) => (
            <div className="row row--principle" key={f.title}>
              <span className="idx">{String(i + 1).padStart(2, '0')}</span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <Band id="interest">
        <div className="sec-head rv">
          <h2>
            Be <em className="serif italic">first</em>
          </h2>
          <span className="eyebrow">{S.status}</span>
        </div>
        <p className="rv big-line">{S.pilot}</p>
        <div className="cta-row rv">
          <InterestButton />
        </div>
        <p className="rv fine">{INTEREST.privacy}</p>
      </Band>

      <section className="section wrap about">
        <p className="rv fine">{S.note}</p>
      </section>
    </>
  )
}

function About() {
  const P = ABOUT
  return (
    <>
      <PageHero eyebrow="About · SEYN" title={<>About <span className="u">SEYN</span>.</>} />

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
        <div className="cta-row rv">
          <CallButton />
        </div>
      </section>
    </>
  )
}

/* ---------------------------------------------------------------
 * Shell
 * -------------------------------------------------------------*/

const NAV = [
  { to: '/seynsei', label: 'SEYNSEI' },
  { to: '/about', label: 'About' },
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
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <br />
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
