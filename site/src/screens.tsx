import type { CSSProperties } from 'react'
import type { PanelKind, Project, ScreenKind } from './data'

/* ---------- drawn phone screens ---------- */

export function Screen({ kind }: { kind: ScreenKind }) {
  switch (kind) {
    case 'macro':
      return (
        <div className="scr scr-macro">
          <div className="scr-top">
            <span>Today</span>
            <i />
          </div>
          <div className="ring">
            <svg viewBox="0 0 100 60" aria-hidden="true">
              <path d="M10 55a40 40 0 0 1 80 0" className="ring-bg" />
              <path d="M10 55a40 40 0 0 1 80 0" className="ring-fg" />
            </svg>
            <b>1,840</b>
            <small>kcal left</small>
          </div>
          <div className="bars">
            {['Protein', 'Carbs', 'Fat'].map((m, i) => (
              <div key={m}>
                <span>{m}</span>
                <em style={{ '--w': `${[72, 48, 60][i]}%` } as CSSProperties} />
              </div>
            ))}
          </div>
          <div className="rows">
            <i />
            <i />
            <i />
          </div>
        </div>
      )
    case 'workout':
      return (
        <div className="scr scr-workout">
          <div className="scr-top">
            <span>Push day</span>
            <i />
          </div>
          <div className="hero-block" />
          {[1, 2, 3, 4].map((n) => (
            <div className="set" key={n}>
              <b>{n}</b>
              <span>{[100, 100, 110, 110][n - 1]} kg</span>
              <span>{[10, 8, 8, 6][n - 1]} reps</span>
              <i className={n < 3 ? 'done' : ''} />
            </div>
          ))}
          <div className="cta">Log set</div>
        </div>
      )
    case 'community':
      return (
        <div className="scr scr-community">
          <div className="scr-top">
            <span>Community</span>
            <i />
          </div>
          {[0, 1].map((n) => (
            <div className="post" key={n}>
              <div className="who">
                <i />
                <span />
              </div>
              <div className="pic" />
              <div className="react">
                <i />
                <i />
                <i />
              </div>
            </div>
          ))}
        </div>
      )
    case 'program':
      return (
        <div className="scr scr-program">
          <div className="scr-top">
            <span>This week</span>
            <i />
          </div>
          <div className="week">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <span key={i} className={i === 2 ? 'on' : i < 2 ? 'past' : ''}>
                {d}
              </span>
            ))}
          </div>
          <div className="card-lg" />
          <div className="rows">
            <i />
            <i />
          </div>
        </div>
      )
    case 'game':
      return (
        <div className="scr scr-game">
          <b className="score">12</b>
          <i className="ball" />
          <i className="star" />
          <i className="paddle" />
        </div>
      )
  }
}

export function Phone({ project, className = '' }: { project: Project; className?: string }) {
  return (
    <div className={`phone ${className}`} style={{ '--tint': project.tint } as CSSProperties}>
      <div className="phone-notch" />
      <div className="phone-screen">
        {project.shot ? (
          <img src={project.shot} alt={`${project.name} screenshot`} loading="lazy" />
        ) : (
          <Screen kind={project.screen ?? 'macro'} />
        )}
      </div>
    </div>
  )
}

export function Panel({ kind }: { kind: PanelKind }) {
  switch (kind) {
    case 'json':
      return (
        <pre className="panel panel-code" aria-hidden="true">
          <span className="c">&gt; 2 boiled eggs, 1 slice sourdough</span>
          {'\n'}
          {'{\n'}
          {'  "calories": '}
          <b>240</b>
          {',\n  "protein": '}
          <b>16</b>
          {',\n  "carbs": '}
          <b>19</b>
          {',\n  "fat": '}
          <b>11</b>
          {'\n}'}
        </pre>
      )
    case 'queries':
      return (
        <div className="panel panel-queries" aria-hidden="true">
          {[
            ['best crm for startups', true],
            ['crm pricing comparison', false],
            ['crm with ai features', true],
            ['simple crm for small teams', false],
          ].map(([q, ok]) => (
            <div key={q as string}>
              <i className={ok ? 'ok' : 'no'}>{ok ? '✓' : '✕'}</i>
              <span>{q}</span>
            </div>
          ))}
        </div>
      )
    case 'eco':
      return (
        <div className="panel panel-eco" aria-hidden="true">
          <b>1,250</b>
          <span>points earned</span>
          <div>
            <i />
            <i />
            <i />
          </div>
        </div>
      )
    case 'letters':
      return (
        <div className="panel panel-letters" aria-hidden="true">
          <span>b</span>
          <span>d</span>
          <span>p</span>
          <span>q</span>
        </div>
      )
  }
}

