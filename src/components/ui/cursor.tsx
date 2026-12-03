import { useEffect, useRef, useState } from 'react'
import { useFinePointer, useReducedMotion } from '../../lib/hooks'
import { cn } from '../../lib/utils'

const INTERACTIVE = 'a,button,input,textarea,select,label,[data-cursor]'

/**
 * Buttery smooth custom cursor.
 * - One requestAnimationFrame loop, frame-rate independent easing (same feel at 60/120/144 Hz).
 * - Writes only `transform` straight to the DOM: no React re-renders while moving, GPU-composited.
 * - Hover / press states change `scale` via CSS transitions (never width/height → no layout).
 * - The loop sleeps when the ring has caught up, so it costs nothing at rest.
 */
export function SmoothCursor() {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const enabled = fine && !reduce

  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [hover, setHover] = useState(false)
  const [label, setLabel] = useState('')
  const [down, setDown] = useState(false)

  useEffect(() => {
    if (!enabled) return
    const root = document.documentElement
    root.classList.add('has-custom-cursor')

    const target = { x: -100, y: -100 }
    const ring = { x: -100, y: -100 }
    let raf = 0
    let last = 0
    let started = false
    let lastHover = false
    let lastLabel = ''

    const place = (el: HTMLDivElement | null, x: number, y: number) => {
      if (el) el.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }

    const tick = (now: number) => {
      // Frame-rate independent lerp: ~0.2 per 60 Hz frame.
      const dt = last ? Math.min(now - last, 64) : 16.67
      last = now
      const k = 1 - Math.pow(1 - 0.2, dt / 16.67)
      ring.x += (target.x - ring.x) * k
      ring.y += (target.y - ring.y) * k
      place(dotRef.current, target.x, target.y)
      place(ringRef.current, ring.x, ring.y)

      if (Math.abs(target.x - ring.x) < 0.05 && Math.abs(target.y - ring.y) < 0.05) {
        raf = 0 // caught up: sleep until the next move
        last = 0
        return
      }
      raf = requestAnimationFrame(tick)
    }

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      target.x = e.clientX
      target.y = e.clientY
      if (!started) {
        started = true
        ring.x = target.x
        ring.y = target.y
        setVisible(true)
      }
      wake()
    }

    const onOver = (e: Event) => {
      const el = (e.target as Element | null)?.closest?.(INTERACTIVE)
      const raw = el?.getAttribute('data-cursor') ?? ''
      const nextLabel = raw && raw !== 'hover' ? raw : ''
      const nextHover = !!el
      // Only touch React state when something actually changed.
      if (nextHover !== lastHover) setHover((lastHover = nextHover))
      if (nextLabel !== lastLabel) setLabel((lastLabel = nextLabel))
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => started && setVisible(true)
    const onDown = () => setDown(true)
    const onUp = () => setDown(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    root.addEventListener('pointerleave', onLeave)
    root.addEventListener('pointerenter', onEnter)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('blur', onUp)

    return () => {
      cancelAnimationFrame(raf)
      root.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      root.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('pointerenter', onEnter)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('blur', onUp)
    }
  }, [enabled])

  if (!enabled) return null

  const ringScale = label ? 2.3 : hover ? 1.55 : 1
  const pressScale = down ? 0.82 : 1

  return (
    <>
      {/* Ring: trails the pointer with easing */}
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[100] will-change-transform"
        style={{ transform: 'translate3d(-100px,-100px,0)' }}
      >
        <div
          className={cn(
            'absolute -top-[17px] -left-[17px] size-[34px] rounded-full border transition-[transform,opacity,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
            label ? 'border-transparent bg-accent' : hover ? 'border-accent bg-accent/10' : 'border-fg/40 bg-transparent',
          )}
          style={{ transform: `scale(${ringScale * pressScale})`, opacity: visible ? 1 : 0 }}
        />
        <span
          className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 font-mono text-[10px] font-semibold tracking-widest text-bg uppercase transition-opacity duration-200"
          style={{ opacity: visible && label ? 1 : 0 }}
        >
          {label}
        </span>
      </div>

      {/* Dot: locked to the pointer */}
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[100] will-change-transform"
        style={{ transform: 'translate3d(-100px,-100px,0)' }}
      >
        <div
          className="absolute -top-[3px] -left-[3px] size-1.5 rounded-full bg-accent transition-[opacity,transform] duration-200"
          style={{ opacity: visible && !label ? 1 : 0, transform: `scale(${hover ? 0 : 1})` }}
        />
      </div>
    </>
  )
}
