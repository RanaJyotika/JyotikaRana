import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useMotionValue, useMotionValueEvent, useSpring } from 'motion/react'
import { cn } from '../../lib/utils'

const ease = [0.22, 1, 0.36, 1] as const

/** React Bits "BlurText": words or letters fade in from a blur when scrolled into view. */
export function BlurText({
  text,
  className,
  by = 'word',
  delay = 0,
  once = true,
}: {
  text: string
  className?: string
  by?: 'word' | 'letter'
  delay?: number
  once?: boolean
}) {
  const parts = by === 'word' ? text.split(' ') : Array.from(text)
  return (
    <motion.span
      aria-label={text}
      role="text"
      className={cn('inline-block', className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.4 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: by === 'word' ? 0.07 : 0.035, delayChildren: delay } } }}
    >
      {parts.map((part, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block will-change-[transform,filter,opacity]"
          variants={{
            hidden: { opacity: 0, filter: 'blur(12px)', y: '0.35em' },
            show: { opacity: 1, filter: 'blur(0px)', y: 0, transition: { duration: 0.7, ease } },
          }}
        >
          {part === ' ' ? ' ' : part}
          {by === 'word' && i < parts.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </motion.span>
  )
}

/** Aceternity "Flip Words": cycles through words with a letter-by-letter blur flip. */
export function FlipWords({ words, interval = 2600, className }: { words: string[]; interval?: number; className?: string }) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval)
    return () => clearInterval(id)
  }, [words.length, interval])
  const word = words[index]

  return (
    <span className={cn('relative inline-block', className)} aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.span
          key={word}
          className="inline-block"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30, x: 30, filter: 'blur(8px)', scale: 1.6, position: 'absolute' }}
          transition={{ type: 'spring', stiffness: 120, damping: 14 }}
        >
          {Array.from(word).map((ch, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: i * 0.03, duration: 0.35 }}
            >
              {ch === ' ' ? ' ' : ch}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

/** Magic UI "NumberTicker": springs from 0 to the value once visible. */
export function NumberTicker({ value, decimals = 0, className }: { value: number; decimals?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const mv = useMotionValue(0)
  const spring = useSpring(mv, { damping: 45, stiffness: 80 })
  useEffect(() => {
    if (inView) mv.set(value)
  }, [inView, mv, value])
  useMotionValueEvent(spring, 'change', (v) => {
    if (ref.current) ref.current.textContent = v.toFixed(decimals)
  })
  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {(0).toFixed(decimals)}
    </span>
  )
}

/** Magic UI "Animated Shiny Text": a light sweep across muted text. */
export function ShinyText({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'animate-shine bg-[length:200%_100%] bg-clip-text text-transparent',
        'bg-[linear-gradient(110deg,var(--muted)_35%,var(--fg)_50%,var(--muted)_65%)]',
        className,
      )}
    >
      {children}
    </span>
  )
}

/** A name whose letters spring up when hovered / tapped. */
export function BouncyLetters({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={cn('inline-flex', className)} aria-label={text} role="text">
      {Array.from(text).map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="text-gradient animate-gradient inline-block cursor-default select-none"
          initial={{ opacity: 0, y: 60, rotateX: -90, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
          transition={{ delay: delay + i * 0.06, duration: 0.8, ease }}
          whileHover={{ y: -14, scale: 1.08, transition: { type: 'spring', stiffness: 400, damping: 8 } }}
          whileTap={{ y: -14, scale: 1.08, transition: { type: 'spring', stiffness: 400, damping: 8 } }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  )
}
