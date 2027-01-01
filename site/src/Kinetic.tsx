import { useEffect, useRef } from 'react'

// Variable-font headline. Each letter changes width and weight with its
// distance from the cursor; with no cursor (touch) a slow wave runs through it.

interface Props {
  text: string
  className?: string
  /** [far, near] values for the width axis (62–125). */
  wdth?: [number, number]
  /** [far, near] values for the weight axis (100–900). */
  wght?: [number, number]
  radius?: number
}

const WDTH: [number, number] = [68, 125]
const WGHT: [number, number] = [560, 900]

export default function Kinetic({
  text,
  className = '',
  wdth = WDTH,
  wght = WGHT,
  radius = 320,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const letters = Array.from(el.querySelectorAll<HTMLSpanElement>('[data-k]'))
    const cur = letters.map(() => 0)
    const fine = window.matchMedia('(pointer: fine)').matches
    const mouse = { x: -9999, y: -9999, active: false }
    let visible = true
    let raf = 0

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.active = true
    }
    const onLeave = () => (mouse.active = false)

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(frame)
      }
    })
    io.observe(el)

    const frame = (now: number) => {
      const t = now / 1000
      for (let i = 0; i < letters.length; i++) {
        const l = letters[i]
        let target: number
        if (fine && mouse.active) {
          const r = l.getBoundingClientRect()
          const dx = mouse.x - (r.left + r.width / 2)
          const dy = mouse.y - (r.top + r.height / 2)
          const d = Math.hypot(dx, dy)
          const k = Math.max(0, 1 - d / radius)
          target = k * k * (3 - 2 * k)
        } else {
          target = 0.5 + 0.5 * Math.sin(t * 1.3 - i * 0.55)
          target *= 0.85
        }
        cur[i] += (target - cur[i]) * 0.14
        const a = wdth[0] + (wdth[1] - wdth[0]) * cur[i]
        const b = wght[0] + (wght[1] - wght[0]) * cur[i]
        l.style.fontVariationSettings = `'wdth' ${a.toFixed(1)}, 'wght' ${b.toFixed(0)}`
      }
      if (visible && !document.hidden) raf = requestAnimationFrame(frame)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [radius, wdth, wght])

  return (
    <span ref={ref} className={`kinetic ${className}`} aria-label={text}>
      {Array.from(text).map((ch, i) =>
        ch === ' ' ? (
          <span key={i} aria-hidden="true">
            &nbsp;
          </span>
        ) : (
          <span key={i} data-k aria-hidden="true">
            {ch}
          </span>
        ),
      )}
    </span>
  )
}
