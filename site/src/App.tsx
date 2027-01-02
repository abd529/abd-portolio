import { useEffect, useRef, useState, type CSSProperties } from 'react'
import {
  builds,
  certifications,
  education,
  experience,
  featured,
  profile,
  skills,
  stats,
  type Project,
} from './data'
import Cursor from './Cursor'
import Kinetic from './Kinetic'
import Phone3D from './Phone3D'
import Shader from './Shader'
import { Panel, Phone } from './screens'

const TITLE_WDTH: [number, number] = [70, 104]
// Capped so the widened letters stay inside the text column, clear of the phone.
const NAME_WDTH: [number, number] = [68, 108]
const ROW_WDTH: [number, number] = [66, 112]
const TITLE_WGHT: [number, number] = [820, 900]

function useMedia(query: string) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const m = window.matchMedia(query)
    const on = () => setMatch(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [query])
  return match
}

function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) return
    document.documentElement.classList.add('js-reveal')
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function LahoreTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Karachi',
    }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = window.setInterval(() => setT(fmt()), 20_000)
    return () => window.clearInterval(id)
  }, [])
  return <>{t}</>
}

function Links({ project }: { project: Project }) {
  if (!project.links.length) return null
  return (
    <div className="links">
      {project.links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" data-cursor="Visit">
          {l.label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  )
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="chips">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  )
}

function Nav() {
  return (
    <nav className="nav">
      <a className="brand" href="#top" aria-label="Back to top">
        <b>AA</b>
      </a>
      <p className="nav-clock">
        <i /> Lahore <LahoreTime />
      </p>
      <div className="nav-links">
        <a href="#work">Products</a>
        <a href="#experience">Experience</a>
        <a href="#builds">Builds</a>
        <a className="nav-cta" href={`mailto:${profile.email}`}>
          Email me
        </a>
      </div>
    </nav>
  )
}

function BigHead({ n, ghost, solid, note }: { n: string; ghost: string; solid: string; note?: string }) {
  return (
    <header className="big-head reveal">
      <span className="sec-n">{n}</span>
      <h2>
        <span className="ghost">{ghost}</span> {solid}
      </h2>
      {note ? <p>{note}</p> : null}
    </header>
  )
}

function Chapter({ p, i, wide }: { p: Project; i: number; wide: boolean }) {
  return (
    <article className="chapter" data-chapter={p.id} style={{ '--tint': p.tint } as CSSProperties}>
      <span className="chapter-n" aria-hidden="true">
        {String(i + 1).padStart(2, '0')}
      </span>
      <p className="meta reveal">
        {p.kind} · {p.year}
      </p>
      <h3 className="reveal">
        <Kinetic text={p.name} wdth={TITLE_WDTH} wght={TITLE_WGHT} radius={380} />
      </h3>
      <p className="chapter-sum reveal">{p.summary}</p>
      {!wide ? (
        <div className="chapter-phone reveal">
          <Phone project={p} />
        </div>
      ) : null}
      <dl className="spec reveal">
        <div>
          <dt>Role</dt>
          <dd>{p.role}</dd>
        </div>
        <div>
          <dt>What I did</dt>
          <dd>
            <ul>
              {p.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt>Stack</dt>
          <dd>
            <Chips items={p.stack} />
          </dd>
        </div>
      </dl>
      <div className="reveal">
        <Links project={p} />
      </div>
    </article>
  )
}

function BuildRow({ p, i, onOpen }: { p: Project; i: number; onOpen?: (id: string) => void }) {
  const [open, setOpen] = useState(false)
  return (
    <article className="row reveal" data-open={open} style={{ '--tint': p.tint } as CSSProperties}>
      <button
        className="row-head"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        data-cursor={open ? 'Close' : 'Open'}
      >
        <span className="row-n">{String(i + 1).padStart(2, '0')}</span>
        <span className="row-name">
          <Kinetic text={p.name} wdth={ROW_WDTH} wght={TITLE_WGHT} radius={340} />
        </span>
        <span className="row-kind">
          {p.kind}
          <br />
          {p.year}
        </span>
        <span className="row-plus" aria-hidden="true" />
      </button>
      <p className="row-sum">{p.summary}</p>
      <div className="row-more">
        <div>
          <div className="row-grid">
            <div>
              {p.points.length ? (
                <ul className="pts">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              ) : null}
              <p className="role">
                <b>Role</b> {p.role}
              </p>
              <Chips items={p.stack} />
              <div className="row-actions">
                <Links project={p} />
                {onOpen ? (
                  <button className="open-on-phone" onClick={() => onOpen(p.id)}>
                    Open on the phone ↑
                  </button>
                ) : null}
              </div>
            </div>
            <div className="row-visual">
              {p.panel ? <Panel kind={p.panel} /> : <Phone project={p} className="phone-sm" />}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

function Changelog() {
  const entries = experience.flatMap((job, j) =>
    job.roles.map((r, k) => ({
      ver: `v${experience.length - j}.${job.roles.length - 1 - k}`,
      title: r.title,
      company: job.company,
      meta: job.meta,
      dates: r.dates || job.dates,
      points: r.points,
      head: k === 0,
    })),
  )
  return (
    <ol className="log">
      {entries.map((e) => (
        <li className={`log-row reveal ${e.head ? 'major' : ''}`} key={e.ver}>
          <span className="log-ver">{e.ver}</span>
          <div className="log-main">
            <h3>{e.title}</h3>
            <p className="log-co">
              {e.company} <span>· {e.meta}</span>
            </p>
            <ul>
              {e.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
          <span className="log-date">{e.dates}</span>
        </li>
      ))}
    </ol>
  )
}

function Toolkit() {
  return (
    <>
      <div className="belts" aria-hidden="true">
        {skills.map((s, i) => (
          <div className={`belt ${i % 2 ? 'rev outline' : ''}`} key={s.group}>
            <div className="belt-run">
              {[0, 1, 2, 3].map((r) => (
                <span key={r}>
                  {s.items.map((it) => (
                    <b key={it}>{it}</b>
                  ))}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <ul className="sr-only">
        {skills.map((s) => (
          <li key={s.group}>
            {s.group}: {s.items.join(', ')}
          </li>
        ))}
      </ul>
      <div className="papers">
        <div className="paper reveal">
          <p className="meta">Education</p>
          <h3>{education.degree}</h3>
          <p>{education.school}</p>
          <p className="dates">{education.dates}</p>
        </div>
        <div className="paper reveal">
          <p className="meta">Award</p>
          <h3>Google Solution Challenge 2022</h3>
          <p>Global Top 50 out of 800+ teams, as Flutter lead on Dyslexic.</p>
        </div>
        <div className="paper reveal">
          <p className="meta">Certifications</p>
          <ul>
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

function Contact() {
  return (
    <footer className="contact" id="contact">
      <p className="eyebrow reveal">
        <i /> Contact
      </p>
      <h2>
        <Kinetic text="LET'S SHIP" />
        <em>something together.</em>
      </h2>
      <a className="mail reveal" href={`mailto:${profile.email}`} data-cursor="Say hi">
        {profile.email}
      </a>
      <div className="contact-links reveal">
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn ↗
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub ↗
        </a>
      </div>
      <p className="fine">
        © {new Date().getFullYear()} Abdullah Ayaz · {profile.location} · No template. CSS 3D, GLSL and a variable font.
      </p>
    </footer>
  )
}

export default function App() {
  useReveal()
  const wide = useMedia('(min-width: 980px)')
  const [view, setView] = useState('home')
  const [spins, setSpins] = useState(0)
  const [chapter, setChapter] = useState('home')
  const current = useRef('home')
  const swap = useRef(0)

  // The sticky phone follows the story: each chapter turns it and opens that app.
  useEffect(() => {
    if (!wide) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          const id = (e.target as HTMLElement).dataset.chapter!
          if (id === current.current) continue
          current.current = id
          setChapter(id)
          setSpins((s) => s + 1)
          window.clearTimeout(swap.current)
          swap.current = window.setTimeout(() => setView(id), 320)
        }
      },
      { rootMargin: '-48% 0px -48% 0px' },
    )
    document.querySelectorAll('[data-chapter]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [wide])

  const openOnPhone = (id: string) => {
    current.current = id
    setView(id)
    document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' })
  }

  const idx = featured.findIndex((p) => p.id === chapter)
  const tilt: [number, number] = chapter === 'home' ? [6, -20] : idx % 2 ? [5, 16] : [5, -16]
  const active = [...featured, ...builds].find((p) => p.id === view)

  return (
    <>
      <Shader />
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main>
        <section className="stage">
          <div className="stage-copy">
            <div className="hero" id="top" data-chapter="home">
              <p className="eyebrow">
                <i /> {profile.title} · {profile.location}
              </p>
              <h1>
                <Kinetic text="ABDULLAH" wdth={NAME_WDTH} />
                <Kinetic text="AYAZ" className="accent-dot" wdth={NAME_WDTH} />
              </h1>
              <p className="lede">
                I build <em>mobile products</em> and ship them end to end: the Flutter app, the Go
                services behind it, and the <em>AI features</em> in between.
              </p>
              <div className="hero-cta">
                <a className="btn btn-solid" href="#work">
                  See the work ↓
                </a>
                <a className="btn" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </div>
              {!wide ? (
                <div className="hero-phone">
                  <Phone3D view={view} onView={setView} spins={spins} tilt={[6, -14]} />
                  <p className="device-cap">This phone works. Tap an app.</p>
                </div>
              ) : null}
              <dl className="stats">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt>{s.value}</dt>
                    <dd>{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div id="work" className="work-head">
              <BigHead
                n="01"
                ghost="Shipped"
                solid="products"
                note="Apps with real users, on the App Store and Google Play."
              />
            </div>
            {featured.map((p, i) => (
              <Chapter key={p.id} p={p} i={i} wide={wide} />
            ))}
          </div>

          {wide ? (
            <div className="stage-device">
              <div className="stage-sticky">
                <Phone3D view={view} onView={setView} spins={spins} tilt={tilt} />
                <p className="device-cap">
                  <b>{active ? active.name : 'Home screen'}</b>
                  {active ? 'Press the bar to go home.' : 'This phone works. Tap an app.'}
                </p>
              </div>
            </div>
          ) : null}
        </section>

        <section className="sec" id="experience">
          <BigHead n="02" ghost="Work" solid="experience" note="Where I've worked, newest role first." />
          <Changelog />
        </section>

        <section className="sec" id="builds">
          <BigHead
            n="03"
            ghost="Builds &"
            solid="experiments"
            note="Things I made on my own time, or led myself."
          />
          <div className="index">
            {builds.map((p, i) => (
              <BuildRow key={p.id} p={p} i={i} onOpen={wide ? openOnPhone : undefined} />
            ))}
          </div>
        </section>

        <section className="sec sec-wide" id="toolkit">
          <div className="sec-inner">
            <BigHead n="04" ghost="Tool" solid="kit" />
          </div>
          <Toolkit />
        </section>
      </main>
      <Contact />
    </>
  )
}
