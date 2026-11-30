import { useEffect, useRef, useState } from 'react'
import './App.css'
import { APPS, ABOUT, CONTACT, DIVISIONS } from './content'

/* ---------------------------------------------------------------
 * Tiny router — no dependency. Pages live at /, /systems,
 * /property, /marketing, /wellbeing and /about. /apps still works (old links).
 * vercel.json rewrites every path to index.html.
 * -------------------------------------------------------------*/

const PAGES = {
  '/': { title: 'SEYN — be seyn', Page: Home },
  '/systems': { title: 'Systems — SEYN', Page: Systems },
  '/property': { title: 'Property — SEYN', Page: Property },
  '/marketing': { title: 'Marketing — SEYN', Page: Marketing },
  '/wellbeing': { title: 'Wellbeing — SEYN', Page: Wellbeing },
  '/apps': { title: 'Systems — SEYN', Page: Systems },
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
    <a
      className={`btn${solid ? ' btn--solid' : ''}`}
      href={href}
      {...(CONTACT.href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
    >
      {CONTACT.label}
    </a>
  )
}

function Home() {
  return (
    <>
      <header className="hero wrap" id="top">
        <div className="hero-meta eyebrow">
          <span>SEYN · systems · property · marketing · wellbeing</span>
          <span>United Kingdom</span>
        </div>
        <h1>
          Be <span className="u">seyn</span>.
        </h1>
        <p className="sub">
          Systems that help businesses, property, artists and people perform.
          AI and automation, property analysis, marketing and wellbeing, each
          one built and tested on real work first.
        </p>
        <div className="ctas">
          <CallButton solid />
          <Link className="btn" to="/systems">
            See what we do
          </Link>
        </div>
        <Eye />
      </header>

      <section className="section wrap">
        <div className="sec-head rv">
          <h2>
            Four ways <em className="serif italic">in</em>
          </h2>
          <span className="eyebrow">one idea</span>
        </div>
        <div className="ledger rv">
          {DIVISIONS.map((d) => (
            <Link className="row row--link" to={d.to} key={d.key}>
              <span className="idx">{d.idx}</span>
              <h3>{d.name}</h3>
              <p>{d.blurb}</p>
              <span className="tag">{d.tag} →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section wrap about">
        <span className="eyebrow rv">The mission</span>
        <p className="rv big-line">
          Many forms. One idea. To make the whole world{' '}
          <em>seyn.</em>
        </p>
      </section>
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

function LabCard({ lab }) {
  return (
    <div className="card">
      <Status label={lab.status} />
      <Mark name={lab.mark} />
      <h3>{lab.name}</h3>
      <div className="tagline">{lab.tagline}</div>
      <p>{lab.body}</p>
      {lab.href ? (
        <a className="go" href={lab.href} target="_blank" rel="noopener noreferrer">
          {lab.footer}
        </a>
      ) : (
        <span className="go go--muted">{lab.footer}</span>
      )}
    </div>
  )
}

function Division({ d }) {
  const products = APPS.filter((a) => d.products.includes(a.key))
  return (
    <>
      <PageHero
        eyebrow={`${d.eyebrow} · ${d.status}`}
        title={
          d.heroLead ? (
            <>
              {d.heroLead} <span className="u">seyn</span>.
            </>
          ) : (
            <>
              SEYN <span className="u">{d.name.toLowerCase()}</span>.
            </>
          )
        }
      >
        {d.intro}
      </PageHero>

      <section className="section section--tight wrap">
        <div className="sec-head rv">
          <h2>
            What we <em className="serif italic">do</em>
          </h2>
          <span className="eyebrow">{d.services.length} services</span>
        </div>
        <div className="ledger rv">
          {d.services.map((s, i) => (
            <div className="row row--principle" key={s.title}>
              <span className="idx">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {(products.length > 0 || d.lab) && (
        <Band id={`${d.key}-work`}>
          <div className="sec-head rv">
            <h2>{d.workTitle}</h2>
            <span className="eyebrow">{d.workEyebrow}</span>
          </div>
          <div className="cards cards--three rv">
            {products.map((a) => (
              <AppCard app={a} key={a.key} />
            ))}
            {d.lab && <LabCard lab={d.lab} />}
          </div>
        </Band>
      )}

      <section className="section wrap about">
        <span className="eyebrow rv">Who it's for</span>
        <p className="rv big-line">{d.forWho}</p>
        {d.note && <p className="rv fine">{d.note}</p>}
        <div className="cta-row rv">
          <CallButton solid subject={d.enquirySubject} />
        </div>
      </section>
    </>
  )
}

const division = (key) => DIVISIONS.find((x) => x.key === key)

// Function declarations (not consts) so PAGES at the top of the file can use them.
function Systems() {
  return <Division d={division('systems')} />
}
function Property() {
  return <Division d={division('property')} />
}
function Marketing() {
  return <Division d={division('marketing')} />
}
function Wellbeing() {
  return <Division d={division('wellbeing')} />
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
      </section>
    </>
  )
}

/* ---------------------------------------------------------------
 * Shell
 * -------------------------------------------------------------*/

const NAV = [
  { to: '/systems', label: 'Systems' },
  { to: '/property', label: 'Property' },
  { to: '/marketing', label: 'Marketing' },
  { to: '/wellbeing', label: 'Wellbeing' },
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
