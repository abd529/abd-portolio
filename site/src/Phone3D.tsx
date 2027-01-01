import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { builds, featured, profile, type Project } from './data'
import { Panel, Screen } from './screens'

// A phone built from stacked CSS 3D layers, so the screen is real DOM:
// it runs a small home screen, and every project opens as an app.

const apps: Project[] = [...featured, ...builds]
const SLICES = 13
const DEPTH = 15

function ink(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  const l = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
  return l > 0.55 ? '#0b0c0f' : '#ffffff'
}

function monogram(name: string) {
  const words = name.split(' ')
  return (words.length > 1 ? words[0][0] + words[1][0] : name.slice(0, 2)).toUpperCase()
}

function useClock() {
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
  return t
}

/* ---------- apps ---------- */

function Game() {
  const ref = useRef<HTMLCanvasElement>(null)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(0)
  const [running, setRunning] = useState(false)
  const [played, setPlayed] = useState(false)
  const paddle = useRef(0.5)

  useEffect(() => {
    const c = ref.current
    if (!c || !running) return
    const ctx = c.getContext('2d')!
    const W = 200
    const H = Math.max(200, Math.round((W * c.clientHeight) / Math.max(c.clientWidth, 1)))
    c.width = W * 2
    c.height = H * 2
    ctx.scale(2, 2)
    const b = { x: W / 2, y: H * 0.25, vx: 1.5, vy: 1.9 }
    let s = 0
    let raf = 0
    const PW = 56
    const PY = H - 26

    const tick = () => {
      b.x += b.vx
      b.y += b.vy
      if (b.x < 8 || b.x > W - 8) b.vx *= -1
      if (b.y < 8) b.vy *= -1
      const px = 8 + paddle.current * (W - 16 - PW)
      if (b.vy > 0 && b.y > PY - 8 && b.y < PY + 4 && b.x > px - 6 && b.x < px + PW + 6) {
        b.vy = -Math.abs(b.vy) * 1.04
        b.vx = ((b.x - (px + PW / 2)) / (PW / 2)) * 3
        s += 1
        setScore(s)
      }
      if (b.y > H + 12) {
        setBest((v) => Math.max(v, s))
        setRunning(false)
        return
      }
      ctx.fillStyle = '#07080c'
      ctx.fillRect(0, 0, W, H)
      ctx.fillStyle = 'rgba(255,255,255,0.08)'
      ctx.font = '800 92px Archivo Variable, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(String(s), W / 2, H * 0.48)
      ctx.shadowColor = '#22e3ee'
      ctx.shadowBlur = 18
      ctx.fillStyle = '#22e3ee'
      ctx.beginPath()
      ctx.arc(b.x, b.y, 7, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowBlur = 8
      ctx.beginPath()
      ctx.roundRect(px, PY, PW, 7, 4)
      ctx.fill()
      ctx.shadowBlur = 0
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [running])

  return (
    <div
      className="game"
      onPointerMove={(e) => {
        const r = e.currentTarget
        paddle.current = Math.min(1, Math.max(0, e.nativeEvent.offsetX / r.clientWidth))
      }}
    >
      <canvas ref={ref} />
      {!running ? (
        <button
          data-cursor="Play"
          className="game-start"
          onClick={() => {
            setScore(0)
            setPlayed(true)
            setRunning(true)
          }}
        >
          <b>{played ? `Score ${score}` : 'Bounce Loop'}</b>
          <span>{played ? `Best ${best} · tap to retry` : 'Tap to play. Move to steer.'}</span>
        </button>
      ) : null}
    </div>
  )
}

const RUNS = [
  { q: '2 boiled eggs and sourdough toast', out: { calories: 240, protein: 16, carbs: 19, fat: 11 } },
  { q: 'chicken biryani, one plate', out: { calories: 520, protein: 28, carbs: 62, fat: 17 } },
  { q: 'greek yogurt with honey', out: { calories: 190, protein: 15, carbs: 24, fat: 4 } },
]

function LlmDemo() {
  const [i, setI] = useState(0)
  const [n, setN] = useState(0)
  const run = RUNS[i]
  const done = n >= run.q.length

  useEffect(() => {
    if (!done) {
      const id = window.setTimeout(() => setN((v) => v + 1), 45)
      return () => window.clearTimeout(id)
    }
    const id = window.setTimeout(() => {
      setI((v) => (v + 1) % RUNS.length)
      setN(0)
    }, 3200)
    return () => window.clearTimeout(id)
  }, [n, done])

  return (
    <div className="llm">
      <p className="llm-tag">macro-llm · sample run</p>
      <p className="llm-q">
        <i>&gt;</i> {run.q.slice(0, n)}
        <em className={done ? 'off' : ''} />
      </p>
      {done ? (
        <pre className="llm-out">
          {'{\n'}
          {Object.entries(run.out).map(([k, v], idx, arr) => (
            <span key={k} style={{ animationDelay: `${idx * 110}ms` }}>
              {'  '}"{k}": <b>{v}</b>
              {idx < arr.length - 1 ? ',' : ''}
              {'\n'}
            </span>
          ))}
          {'}'}
        </pre>
      ) : null}
    </div>
  )
}

function AppView({ p }: { p: Project }) {
  const link = p.links[0]
  return (
    <div className="app" style={{ '--tint': p.tint } as CSSProperties}>
      <div className="app-body">
        {p.id === 'bounce-loop' ? (
          <Game />
        ) : p.id === 'macro-llm' ? (
          <LlmDemo />
        ) : p.screen ? (
          <Screen kind={p.screen} />
        ) : p.panel ? (
          <div className="app-panel">
            <Panel kind={p.panel} />
          </div>
        ) : null}
      </div>
      <div className="app-sheet">
        <div>
          <b>{p.name}</b>
          <span>{p.kind}</span>
        </div>
        {link ? (
          <a href={link.href} target="_blank" rel="noreferrer">
            {link.label} ↗
          </a>
        ) : null}
      </div>
    </div>
  )
}

function Home({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <div className="home">
      <div className="widget">
        <small>Now</small>
        <b>{profile.now}</b>
        <span>{profile.location}</span>
      </div>
      <div className="icons">
        {apps.map((p) => (
          <button key={p.id} onClick={() => onOpen(p.id)} aria-label={`Open ${p.name}`} data-cursor="Tap">
            <i style={{ background: p.tint, color: ink(p.tint) }}>{monogram(p.name)}</i>
            <span>{p.name}</span>
          </button>
        ))}
      </div>
      <div className="dock">
        <a href={`mailto:${profile.email}`} aria-label="Email">
          @
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          in
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          {'</>'}
        </a>
      </div>
    </div>
  )
}

/* ---------- device ---------- */

interface Props {
  view: string
  onView: (id: string) => void
  /** Increment to make the phone do a full turn. */
  spins: number
  /** Resting tilt in degrees: [x, y]. */
  tilt?: [number, number]
  className?: string
}

const TILT: [number, number] = [6, -18]

export default function Phone3D({ view, onView, spins, tilt = TILT, className = '' }: Props) {
  const scene = useRef<HTMLDivElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const clock = useClock()
  const target = useRef({ rx: tilt[0], ry: tilt[1], px: 0, py: 0 })

  useEffect(() => {
    target.current.rx = tilt[0]
    target.current.ry = tilt[1] + spins * 360
  }, [tilt, spins])

  useEffect(() => {
    const el = body.current
    const sc = scene.current
    if (!el || !sc) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cur = { rx: target.current.rx, ry: target.current.ry - 50 }
    let raf = 0
    let visible = true

    const onMove = (e: PointerEvent) => {
      target.current.px = (e.clientX / window.innerWidth - 0.5) * 2
      target.current.py = (e.clientY / window.innerHeight - 0.5) * 2
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(frame)
      }
    })
    io.observe(sc)

    const frame = (now: number) => {
      const t = target.current
      const float = reduce ? 0 : Math.sin(now / 1400) * 2.2
      const rx = t.rx - t.py * 7 + float * 0.5
      const ry = t.ry + t.px * 12 + float
      const k = reduce ? 1 : 0.075
      cur.rx += (rx - cur.rx) * k
      cur.ry += (ry - cur.ry) * k
      el.style.transform = `rotateX(${cur.rx.toFixed(2)}deg) rotateY(${cur.ry.toFixed(2)}deg)`
      const a = (((cur.ry % 360) + 540) % 360) - 180
      el.style.setProperty('--glare', `${(50 - a * 1.6).toFixed(1)}%`)
      sc.style.setProperty('--lift', `${(Math.sin(now / 1400) * 6).toFixed(1)}px`)
      if (visible && !document.hidden) raf = requestAnimationFrame(frame)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  const project = apps.find((p) => p.id === view)

  return (
    <div className={`p3d-scene ${className}`} ref={scene}>
      <div className="p3d" ref={body}>
        {Array.from({ length: SLICES }, (_, i) => (
          <i
            key={i}
            className="p3d-slice"
            style={{ transform: `translateZ(${(-DEPTH / 2 + (i * DEPTH) / (SLICES - 1)).toFixed(2)}px)` }}
          />
        ))}
        <div className="p3d-back" style={{ transform: `translateZ(${-DEPTH / 2 - 0.5}px) rotateY(180deg)` }}>
          <div className="cam">
            <i />
            <i />
            <i />
          </div>
          <b>AA</b>
        </div>
        <div className="p3d-front" style={{ transform: `translateZ(${DEPTH / 2 + 0.5}px)` }}>
          <div className="p3d-screen">
            <div className="os">
              <div className={`status ${project && !['macropath', 'grounds', 'reset'].includes(project.id) ? 'light' : project ? 'dark' : 'light'}`}>
                <span>{clock}</span>
                <span className="sig">
                  <i />
                  <i />
                  <i />
                  <em />
                </span>
              </div>
              <div className="island" />
              <div className="os-view" key={view}>
                {project ? <AppView p={project} /> : <Home onOpen={onView} />}
              </div>
              {project ? (
                <button className="home-bar" onClick={() => onView('home')} aria-label="Back to home screen" data-cursor="Home">
                  <i />
                </button>
              ) : null}
            </div>
            <div className="glare" />
          </div>
        </div>
      </div>
      <div className="p3d-shadow" />
    </div>
  )
}
