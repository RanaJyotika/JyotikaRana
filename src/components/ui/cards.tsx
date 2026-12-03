import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react'
import { cn } from '../../lib/utils'
import { useFinePointer, useReducedMotion } from '../../lib/hooks'

/**
 * Magic UI "MagicCard" / React Bits "SpotlightCard":
 * a gradient border + inner glow that follow the cursor (or finger).
 */
export function SpotlightCard({
  children,
  className,
  innerClassName,
}: {
  children: ReactNode
  className?: string
  innerClassName?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(-600)
  const my = useMotionValue(-600)

  const onMove = (e: PointerEvent) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    mx.set(e.clientX - r.left)
    my.set(e.clientY - r.top)
  }
  const reset = () => {
    mx.set(-600)
    my.set(-600)
  }

  // Glows are pre-painted circles moved with transforms → GPU only, no repaints while moving.
  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={cn('group/spot relative isolate overflow-hidden rounded-3xl bg-line p-px', className)}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 -z-10 -mt-[300px] -ml-[300px] size-[600px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform group-hover/spot:opacity-100 group-active/spot:opacity-100 [background:radial-gradient(circle_closest-side,rgb(var(--accent-rgb)/0.95),rgb(34_211_238/0.5)_45%,transparent)]"
        style={{ x: mx, y: my }}
      />
      <div className={cn('relative h-full overflow-hidden rounded-[calc(1.5rem-1px)] bg-card', innerClassName)}>
        <motion.div
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 -mt-[420px] -ml-[420px] size-[840px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform group-hover/spot:opacity-100 group-active/spot:opacity-100 [background:radial-gradient(circle_closest-side,rgb(var(--accent-rgb)/0.13),transparent)]"
          style={{ x: mx, y: my }}
        />
        <div className="relative h-full">{children}</div>
      </div>
    </div>
  )
}

/**
 * Aceternity "3D Card": tilts toward the cursor with a moving glare.
 * On touch devices it gently floats on its own and still tilts while dragged.
 */
export function TiltCard({
  children,
  className,
  innerClassName,
  max = 10,
  idle = true,
}: {
  children: ReactNode
  className?: string
  innerClassName?: string
  max?: number
  idle?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const interacting = useRef(false)
  const rx = useSpring(0, { stiffness: 160, damping: 18 })
  const ry = useSpring(0, { stiffness: 160, damping: 18 })
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const glareOpacity = useSpring(0, { stiffness: 200, damping: 30 })
  const glare = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.22), transparent 55%)`

  // Ambient float on touch screens so the card never feels static.
  useEffect(() => {
    if (fine || reduce || !idle) return
    let raf = 0
    const tick = (t: number) => {
      if (!interacting.current) {
        rx.set(Math.sin(t / 1400) * (max * 0.45))
        ry.set(Math.cos(t / 1700) * (max * 0.6))
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [fine, reduce, idle, max, rx, ry])

  const onMove = (e: PointerEvent) => {
    if (reduce) return
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    interacting.current = true
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * max * 2)
    rx.set(-(py - 0.5) * max * 2)
    gx.set(px * 100)
    gy.set(py * 100)
    glareOpacity.set(1)
  }
  const onLeave = () => {
    interacting.current = false
    rx.set(0)
    ry.set(0)
    glareOpacity.set(0)
  }

  return (
    <div className={cn('[perspective:1200px]', className)}>
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onPointerCancel={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className={cn('relative h-full will-change-transform', innerClassName)}
      >
        {children}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-overlay"
          style={{ background: glare, opacity: glareOpacity }}
        />
      </motion.div>
    </div>
  )
}
