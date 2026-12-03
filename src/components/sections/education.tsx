import { useId, useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { BookOpen, GraduationCap, MapPin, Sparkles } from 'lucide-react'
import { Section, SectionHeading } from '../ui/section'
import { SpotlightCard } from '../ui/cards'
import { NumberTicker } from '../ui/text'
import { education, type Education as EducationItem } from '../../data/portfolio'

/** Circular progress ring that fills to your GPA / percentage when scrolled into view. */
function ScoreRing({ score }: { score: EducationItem['score'] }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const gradId = 'score-' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const R = 52
  const C = 2 * Math.PI * R
  const pct = Math.min(1, Math.max(0, score.value / score.max))
  const isPercent = score.max === 100
  const decimals = Number.isInteger(score.value) ? 0 : 1

  return (
    <div ref={ref} className="relative grid size-32 shrink-0 place-items-center md:size-36">
      <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90 drop-shadow-[0_0_10px_rgb(var(--accent-rgb)/0.35)]">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" style={{ stopColor: 'var(--accent-3)' }} />
            <stop offset="50%" style={{ stopColor: 'var(--accent)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--accent-2)' }} />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r={R} fill="none" stroke="var(--line)" strokeWidth="8" />
        <motion.circle
          cx="60"
          cy="60"
          r={R}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={C}
          initial={{ strokeDashoffset: C }}
          animate={{ strokeDashoffset: inView ? C * (1 - pct) : C }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        />
      </svg>
      <div className="text-center">
        <p className="font-display text-3xl font-bold leading-none md:text-4xl">
          <NumberTicker value={score.value} decimals={decimals} />
          {isPercent && <span className="text-xl md:text-2xl">%</span>}
        </p>
        <p className="mt-1.5 font-mono text-[10px] tracking-widest text-muted uppercase">
          {score.label}
          {!isPercent && ` / ${score.max}`}
        </p>
      </div>
    </div>
  )
}

export function Education() {
  return (
    <Section id="education">
      <SectionHeading
        index="04"
        eyebrow="Education"
        title="Where I learned the fundamentals."
        subtitle="Degrees, grades and the coursework that built my foundation in computer science."
      />

      <div className="grid gap-6">
        {education.map((item, i) => (
          <motion.div
            key={item.degree + item.period}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <SpotlightCard innerClassName="p-6 md:p-8">
              <div className="flex flex-col-reverse gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-accent md:text-sm">
                    <span className="inline-flex items-center gap-1.5">
                      <GraduationCap className="size-4" />
                      {item.period}
                    </span>
                    {item.location && (
                      <span className="inline-flex items-center gap-1 text-muted">
                        <MapPin className="size-3.5" />
                        {item.location}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold md:text-3xl">
                    {item.degree}
                    <span className="text-gradient"> · {item.field}</span>
                  </h3>
                  <p className="mt-1 text-lg text-muted">{item.school}</p>

                  {item.highlights.length > 0 && (
                    <ul className="mt-5 space-y-2">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-sm md:text-base">
                          <Sparkles className="mt-0.5 size-4 shrink-0 text-accent-2 md:mt-1" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.coursework && item.coursework.length > 0 && (
                    <div className="mt-6">
                      <p className="mb-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-widest text-muted uppercase">
                        <BookOpen className="size-3.5" /> Coursework
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {item.coursework.map((c, j) => (
                          <motion.span
                            key={c}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 + j * 0.05, type: 'spring', stiffness: 260, damping: 18 }}
                            className="rounded-lg border border-line bg-bg/70 px-2.5 py-1 text-xs font-medium transition-colors hover:border-accent hover:text-accent"
                          >
                            {c}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <ScoreRing score={item.score} />
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
