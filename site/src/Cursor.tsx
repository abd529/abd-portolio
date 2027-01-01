import { useEffect, useRef, useState } from 'react'

// Custom cursor for mouse users: an amber dot that tracks exactly, and a ring
// that trails behind it. Over anything clickable the ring grows, and elements
// with a data-cursor attribute turn it into a labelled badge.

export default function Cursor() {
  const [enabled] = useState(
    () =>
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!enabled) return
    const d = dot.current!
    const r = ring.current!
    const l = label.current!
    const root = document.documentElement
    root.classList.add('has-cursor')

    const pos = { x: -100, y: -100, rx: -100, ry: -100 }
    let raf = 0
    let shown = false

    const show = (v: boolean) => {
      shown = v
      d.style.opacity = r.style.opacity = v ? '1' : '0'
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      pos.x = e.clientX
      pos.y = e.clientY
      if (!shown) {
        pos.rx = pos.x
        pos.ry = pos.y
        show(true)
      }
      const t = e.target as Element | null
      const tagged = t?.closest<HTMLElement>('[data-cursor]')
      const text = tagged?.dataset.cursor ?? ''
      const clickable = !!t?.closest('a, button, [role="button"]')
      const game = !!t?.closest('.game canvas')
      if (l.textContent !== text) l.textContent = text
      r.classList.toggle('is-label', !!text)
      r.classList.toggle('is-link', clickable && !text)
      r.classList.toggle('is-hidden', game)
      d.classList.toggle('is-hidden', !!text)
    }
    const onDown = () => r.classList.add('is-down')
    const onUp = () => r.classList.remove('is-down')
    const onLeave = () => show(false)

    const frame = () => {
      pos.rx += (pos.x - pos.rx) * 0.2
      pos.ry += (pos.y - pos.ry) * 0.2
      d.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
      r.style.transform = `translate3d(${pos.rx.toFixed(1)}px, ${pos.ry.toFixed(1)}px, 0)`
      raf = requestAnimationFrame(frame)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    root.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      root.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      root.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div aria-hidden="true">
      <div className="cur cur-ring" ref={ring}>
        <i>
          <span ref={label} />
        </i>
      </div>
      <div className="cur cur-dot" ref={dot}>
        <i />
      </div>
    </div>
  )
}
