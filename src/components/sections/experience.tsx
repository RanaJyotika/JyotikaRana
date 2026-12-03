import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { CheckCircle2 } from 'lucide-react'
import { Section, SectionHeading } from '../ui/section'
import { SpotlightCard } from '../ui/cards'
import { TechIcon } from '../ui/tech-icon'
import { experience } from '../../data/portfolio'

/** Aceternity "Timeline": a glowing beam fills the rail as you scroll. */
export function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const height = useTransform(progress, [0, 1], ['0%', '100%'])

  return (
    <Section id="experience">
      <SectionHeading
        index="03"
        eyebrow="Journey"
        title="Where I've been building."
        subtitle="Roles, teams and milestones that shaped how I engineer software."
      />

      <div ref={ref} className="relative">
        <div aria-hidden className="absolute top-0 bottom-0 left-[11px] w-px bg-line" />
        <motion.div
          aria-hidden
          style={{ height }}
          className="absolute top-0 left-[11px] w-px bg-gradient-to-b from-accent-3 via-accent to-accent-2 shadow-[0_0_12px_2px_rgb(var(--accent-rgb)/0.6)]"
        >
          <span className="absolute -bottom-1 -left-[3px] size-[7px] rounded-full bg-accent-2 shadow-[0_0_14px_4px_var(--accent-2)]" />
        </motion.div>

        {experience.map((item, i) => (
          <div key={item.period + item.role} className="relative grid gap-4 pb-14 pl-10 last:pb-0 md:grid-cols-[220px_1fr] md:gap-10">
            <motion.span
              aria-hidden
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: '-20% 0px' }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              className="absolute top-1 left-0 grid size-6 place-items-center rounded-full border border-line bg-bg"
            >
              <span className="size-2.5 rounded-full bg-accent shadow-[0_0_10px_2px_rgb(var(--accent-rgb)/0.7)]" />
            </motion.span>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.6 }}
              className="self-start md:sticky md:top-32"
            >
              <p className="font-mono text-sm text-accent">{item.period}</p>
              <p className="mt-1 font-display text-lg font-semibold text-muted md:text-xl">{item.company}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard innerClassName="p-6 md:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold md:text-2xl">{item.role}</h3>
                  <span className="font-mono text-xs text-muted">0{experience.length - i}</span>
                </div>
                <p className="mt-3 text-pretty text-muted">{item.description}</p>
                {item.highlights.length > 0 && (
                <ul className="mt-5 space-y-2.5">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-sm md:text-base">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent-2 md:mt-1" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                )}
                {item.stack.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {item.stack.map((s) => (
                    <span key={s} className="flex items-center gap-1.5 rounded-lg border border-line bg-bg/70 px-2.5 py-1 text-xs font-medium">
                      <TechIcon name={s} className="size-3.5" />
                      {s}
                    </span>
                  ))}
                </div>
                )}
              </SpotlightCard>
            </motion.div>
          </div>
        ))}
      </div>
    </Section>
  )
}
