import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { BlurText } from './text'
import { cn } from '../../lib/utils'

export function Section({ id, children, className }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={cn('relative scroll-mt-20 px-5 py-24 md:px-8 md:py-32', className)}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  )
}

export function SectionHeading({ index, eyebrow, title, subtitle }: { index: string; eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-12 max-w-3xl md:mb-16">
      <motion.p
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-3 font-mono text-sm text-accent"
      >
        <span>{index}</span>
        <span className="h-px w-10 bg-gradient-to-r from-accent to-transparent" />
        <span className="uppercase tracking-[0.2em]">{eyebrow}</span>
      </motion.p>
      <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">
        <BlurText text={title} />
      </h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-5 text-lg text-pretty text-muted"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}

/** Fade-up reveal on scroll, works on every device. */
export function Reveal({ children, className, delay = 0, y = 32 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
