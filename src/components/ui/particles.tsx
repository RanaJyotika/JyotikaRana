import { useEffect, useRef } from 'react'
import { useTheme } from '../../lib/theme'
import { cn } from '../../lib/utils'

type Particle = { x: number; y: number; vx: number; vy: number; bx: number; by: number; r: number; a: number }

/**
 * Constellation particle field (React Bits "Particles" style).
 * Particles drift on their own, are pushed away by the cursor / finger,
 * and link to each other and to the pointer with glowing lines.
 */
export function Particles({
  className,
  density = 0.00011,
  linkDistance = 120,
  interactRadius = 160,
}: {
  className?: string
  density?: number
  linkDistance?: number
  interactRadius?: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const dark = theme === 'dark'
    const c1 = dark ? '167,139,250' : '109,40,217'
    const c2 = dark ? '34,211,238' : '14,116,144'
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let w = 0
    let h = 0
    let particles: Particle[] = []
    let raf = 0
    let visible = true
    const mouse = { x: -9999, y: -9999 }

    const init = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.max(28, Math.min(110, Math.round(w * h * density)))
      particles = Array.from({ length: count }, () => {
        const vx = (Math.random() - 0.5) * 0.4
        const vy = (Math.random() - 0.5) * 0.4
        return { x: Math.random() * w, y: Math.random() * h, vx, vy, bx: vx, by: vy, r: Math.random() * 1.5 + 0.6, a: Math.random() * 0.5 + 0.35 }
      })
    }

    const setPointer = (cx: number, cy: number) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = cx - rect.left
      mouse.y = cy - rect.top
    }
    const onPointer = (e: PointerEvent) => setPointer(e.clientX, e.clientY)
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0]
      if (t) setPointer(t.clientX, t.clientY)
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    // Lines are grouped into a few opacity buckets so each frame needs ~10 stroke calls
    // instead of one per line (thousands): this keeps the main thread free for the cursor.
    const BUCKETS = 5
    const linkD2 = linkDistance * linkDistance
    const mouseR = interactRadius * 1.4
    const mouseR2 = mouseR * mouseR
    const interactR2 = interactRadius * interactRadius

    const draw = () => {
      ctx.clearRect(0, 0, w, h)

      for (const p of particles) {
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const d2 = dx * dx + dy * dy
        if (d2 < interactR2 && d2 > 0) {
          const d = Math.sqrt(d2)
          const f = (1 - d / interactRadius) * 0.6
          p.vx += (dx / d) * f
          p.vy += (dy / d) * f
        }
        // ease back toward the particle's natural drift
        p.vx = p.vx * 0.94 + p.bx * 0.06
        p.vy = p.vy * 0.94 + p.by * 0.06
        p.x += p.vx
        p.y += p.vy
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10
        if (p.y < -10) p.y = h + 10
        if (p.y > h + 10) p.y = -10
      }

      const links = Array.from({ length: BUCKETS }, () => new Path2D())
      const mouseLinks = Array.from({ length: BUCKETS }, () => new Path2D())
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < linkD2) {
            const s = 1 - Math.sqrt(d2) / linkDistance
            const path = links[Math.min(BUCKETS - 1, (s * BUCKETS) | 0)]
            path.moveTo(a.x, a.y)
            path.lineTo(b.x, b.y)
          }
        }
        const mx = a.x - mouse.x
        const my = a.y - mouse.y
        const dm2 = mx * mx + my * my
        if (dm2 < mouseR2) {
          const s = 1 - Math.sqrt(dm2) / mouseR
          const path = mouseLinks[Math.min(BUCKETS - 1, (s * BUCKETS) | 0)]
          path.moveTo(a.x, a.y)
          path.lineTo(mouse.x, mouse.y)
        }
      }

      ctx.lineWidth = 0.7
      for (let b = 0; b < BUCKETS; b++) {
        const s = (b + 0.5) / BUCKETS
        ctx.strokeStyle = `rgba(${c1},${s * 0.28})`
        ctx.stroke(links[b])
        ctx.strokeStyle = `rgba(${c2},${s * 0.55})`
        ctx.stroke(mouseLinks[b])
      }

      // dots in 3 brightness groups → 3 fill calls
      const dots = [new Path2D(), new Path2D(), new Path2D()]
      for (const p of particles) {
        const path = dots[p.a < 0.5 ? 0 : p.a < 0.7 ? 1 : 2]
        path.moveTo(p.x + p.r, p.y)
        path.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      }
      ;[0.4, 0.6, 0.8].forEach((alpha, i) => {
        ctx.fillStyle = `rgba(${c1},${alpha})`
        ctx.fill(dots[i])
      })
    }

    const loop = () => {
      if (visible && !document.hidden) draw()
      raf = requestAnimationFrame(loop)
    }

    init()
    const ro = new ResizeObserver(init)
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    io.observe(canvas)

    if (reduce) {
      draw()
    } else {
      window.addEventListener('pointermove', onPointer, { passive: true })
      window.addEventListener('touchmove', onTouch, { passive: true })
      window.addEventListener('touchstart', onTouch, { passive: true })
      window.addEventListener('touchend', onLeave)
      document.addEventListener('pointerleave', onLeave)
      raf = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('touchmove', onTouch)
      window.removeEventListener('touchstart', onTouch)
      window.removeEventListener('touchend', onLeave)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [theme, density, linkDistance, interactRadius])

  return <canvas ref={canvasRef} aria-hidden className={cn('pointer-events-none absolute inset-0 size-full', className)} />
}
