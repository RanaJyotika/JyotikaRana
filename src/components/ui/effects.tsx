import { Children, useEffect, useMemo, useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { cn } from '../../lib/utils'
import { useReducedMotion } from '../../lib/hooks'

/** Pulls its child toward the cursor (mouse only). */
export function Magnetic({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(0, { stiffness: 220, damping: 14, mass: 0.3 })
  const y = useSpring(0, { stiffness: 220, damping: 14, mass: 0.3 })
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }
  return (
    <motion.div ref={ref} style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset} className={cn('inline-block', className)}>
      {children}
    </motion.div>
  )
}

/** Magic UI "Marquee": infinite horizontal scroller. */
export function Marquee({
  children,
  reverse,
  duration = 40,
  repeat = 4,
  className,
}: {
  children: ReactNode
  reverse?: boolean
  duration?: number
  repeat?: number
  className?: string
}) {
  return (
    <div
      className={cn('group flex overflow-hidden [gap:var(--gap)]', className)}
      style={{ '--duration': `${duration}s`, '--gap': '1rem' } as CSSProperties}
    >
      {Array.from({ length: repeat }).map((_, i) => (
        <div
          key={i}
          aria-hidden={i > 0}
          className={cn(
            'animate-marquee flex shrink-0 justify-around [gap:var(--gap)] group-hover:[animation-play-state:paused]',
            reverse && '[animation-direction:reverse]',
          )}
        >
          {children}
        </div>
      ))}
    </div>
  )
}

/** Magic UI "Orbiting Circles". */
export function OrbitingCircles({
  children,
  radius = 100,
  duration = 20,
  reverse,
  size = 40,
}: {
  children: ReactNode
  radius?: number
  duration?: number
  reverse?: boolean
  size?: number
}) {
  const items = Children.toArray(children)
  return (
    <>
      <svg aria-hidden className="pointer-events-none absolute inset-0 size-full">
        <circle cx="50%" cy="50%" r={radius} fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="4 6" />
      </svg>
      {items.map((child, i) => (
        <div
          key={i}
          className={cn('animate-orbit absolute flex items-center justify-center', reverse && '[animation-direction:reverse]')}
          style={
            {
              '--duration': duration,
              '--radius': radius,
              '--angle': (360 / items.length) * i,
              width: size,
              height: size,
              left: `calc(50% - ${size / 2}px)`,
              top: `calc(50% - ${size / 2}px)`,
            } as CSSProperties
          }
        >
          {child}
        </div>
      ))}
    </>
  )
}

/** Magic UI "Meteors". */
export function Meteors({ count = 14 }: { count?: number }) {
  // Deterministic pseudo-random spread (keeps render pure).
  const meteors = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const r = (n: number) => ((Math.sin((i + 1) * n) * 10000) % 1 + 1) % 1
        return {
          left: `${Math.floor(r(12.9898) * 110) - 5}%`,
          delay: `${(r(78.233) * 6).toFixed(2)}s`,
          duration: `${(r(39.425) * 6 + 4).toFixed(2)}s`,
        }
      }),
    [count],
  )
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {meteors.map((m, i) => (
        <span
          key={i}
          className="animate-meteor absolute top-0 size-0.5 rounded-full bg-accent shadow-[0_0_0_1px_rgb(255_255_255/0.08)] before:absolute before:top-1/2 before:h-px before:w-[60px] before:-translate-y-1/2 before:bg-gradient-to-r before:from-accent before:to-transparent"
          style={{ left: m.left, animationDelay: m.delay, animationDuration: m.duration }}
        />
      ))}
    </div>
  )
}

/** Magic UI "Scroll Progress". */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-accent via-accent-2 to-accent-3"
    />
  )
}

/** React Bits "Click Spark": sparks burst wherever you click or tap. */
export function ClickSpark({ count = 9, radius = 22, duration = 450 }: { count?: number; radius?: number; duration?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    type Spark = { x: number; y: number; angle: number; start: number }
    let sparks: Spark[] = []
    let raf = 0
    let color = '#a78bfa'

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const draw = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      sparks = sparks.filter((s) => {
        const t = (now - s.start) / duration
        if (t >= 1) return false
        const eased = t * (2 - t)
        const dist = eased * radius
        const len = 9 * (1 - eased)
        ctx.strokeStyle = color
        ctx.lineWidth = 2
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(s.x + dist * Math.cos(s.angle), s.y + dist * Math.sin(s.angle))
        ctx.lineTo(s.x + (dist + len) * Math.cos(s.angle), s.y + (dist + len) * Math.sin(s.angle))
        ctx.stroke()
        return true
      })
      raf = sparks.length ? requestAnimationFrame(draw) : 0
    }
    const onDown = (e: globalThis.PointerEvent) => {
      const now = performance.now()
      color = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || color
      for (let i = 0; i < count; i++) sparks.push({ x: e.clientX, y: e.clientY, angle: (2 * Math.PI * i) / count, start: now })
      if (!raf) raf = requestAnimationFrame(draw)
    }
    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointerdown', onDown)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [count, radius, duration, reduce])

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[90] size-full" />
}
