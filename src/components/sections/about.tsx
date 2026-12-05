import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Clock, MapPin, Sparkles } from 'lucide-react'
import { Section, SectionHeading, Reveal } from '../ui/section'
import { SpotlightCard } from '../ui/cards'
import { NumberTicker } from '../ui/text'
import { OrbitingCircles } from '../ui/effects'
import { TechIcon } from '../ui/tech-icon'
import { about, profile } from '../../data/portfolio'

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        index="01"
        eyebrow="About me"
        title="Engineering with curiosity and craft."
        subtitle="A peek behind the screen: what I build, how I think, and what keeps me curious."
      />

      <div className="grid auto-rows-auto grid-cols-1 gap-4 md:grid-cols-6">
        {/* Bio */}
        <Reveal className="md:col-span-4 md:row-span-2">
          <SpotlightCard className="h-full" innerClassName="p-7 md:p-9">
            <div className="flex items-center gap-4">
              <div className="relative size-16 shrink-0 md:size-20">
                <div className="animate-spin-slow absolute -inset-[3px] rounded-full bg-[conic-gradient(from_0deg,var(--accent),var(--accent-2),var(--accent-3),var(--accent))]" />
                <div className="relative grid size-full place-items-center rounded-full bg-card font-display text-3xl font-bold md:text-4xl">
                  <span className="text-gradient animate-gradient">J</span>
                </div>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold">{profile.name}</p>
                <p className="text-muted">
                  {profile.title} · {profile.roles[0]}
                </p>
              </div>
            </div>
            <div className="mt-7 space-y-4 text-base leading-relaxed text-pretty text-muted md:text-lg">
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              {['Systems that scale', 'Pixel-obsessed', 'Milliseconds matter', 'Built for everyone', 'Better together'].map((t, i) => (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.07 }}
                  className="rounded-full border border-line bg-bg/60 px-3 py-1 font-mono text-xs text-muted"
                >
                  {t}
                </motion.span>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Orbit */}
        <Reveal className="md:col-span-2 md:row-span-2" delay={0.1}>
          <SpotlightCard className="h-full" innerClassName="min-h-[340px]">
            <div className="relative h-full min-h-[340px] overflow-hidden">
              <div className="absolute inset-0 grid place-items-center">
                <div className="relative grid size-16 place-items-center rounded-2xl border border-line bg-bg font-mono text-xl font-semibold text-accent shadow-[0_0_60px_-5px_rgb(var(--accent-rgb)/0.7)]">
                  {'</>'}
                </div>
              </div>
              <OrbitingCircles radius={62} duration={18} size={34}>
                {['React', 'TypeScript', 'Tailwind CSS'].map((n) => (
                  <OrbitIcon key={n} name={n} />
                ))}
              </OrbitingCircles>
              <OrbitingCircles radius={118} duration={28} size={40} reverse>
                {['Node.js', 'Next.js', 'MongoDB', 'MySQL', 'Gemini'].map((n) => (
                  <OrbitIcon key={n} name={n} />
                ))}
              </OrbitingCircles>
              <p className="absolute inset-x-0 bottom-4 text-center font-mono text-xs text-muted">my universe, in orbit</p>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Stats */}
        {about.stats.map((s, i) => (
          <Reveal key={s.label} className="md:col-span-2" delay={0.1 * i}>
            <SpotlightCard className="h-full" innerClassName="p-7">
              <p className="font-display text-5xl font-bold tracking-tight md:text-6xl">
                <NumberTicker value={s.value} decimals={s.decimals ?? 0} />
                <span className="text-gradient">{s.suffix}</span>
              </p>
              <p className="mt-2 text-muted">{s.label}</p>
            </SpotlightCard>
          </Reveal>
        ))}

        {/* Currently */}
        <Reveal className="md:col-span-3">
          <SpotlightCard className="h-full" innerClassName="p-7">
            <p className="flex items-center gap-2 font-mono text-sm text-accent">
              <Sparkles className="size-4" /> currently
            </p>
            <ul className="mt-5 space-y-3">
              {about.currently.map((c, i) => (
                <motion.li
                  key={c}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 * i }}
                  className="flex items-center gap-3"
                >
                  <span className="relative flex size-2.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-2 opacity-60" style={{ animationDelay: `${i * 0.4}s` }} />
                    <span className="relative inline-flex size-2.5 rounded-full bg-accent-2" />
                  </span>
                  {c}
                </motion.li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>

        {/* Location & local time */}
        <Reveal className="md:col-span-3" delay={0.1}>
          <SpotlightCard className="h-full" innerClassName="p-7">
            <LocalTime />
          </SpotlightCard>
        </Reveal>
      </div>
    </Section>
  )
}

function OrbitIcon({ name }: { name: string }) {
  return (
    <div className="grid size-full place-items-center rounded-full border border-line bg-card shadow-lg" title={name}>
      <TechIcon name={name} className="size-1/2" />
    </div>
  )
}

function LocalTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  const time = new Intl.DateTimeFormat('en-US', {
    timeZone: profile.timezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(now)

  return (
    <div className="flex h-full flex-col justify-between gap-6">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 font-mono text-sm text-accent">
          <MapPin className="size-4" /> based in {profile.location}
        </p>
        <Clock className="size-5 text-muted" />
      </div>
      <div>
        <p className="font-display text-4xl font-semibold tabular-nums tracking-tight md:text-5xl" aria-live="off">
          {time}
        </p>
        <p className="mt-2 text-muted">My local time · open to remote, hybrid & on-site roles</p>
      </div>
    </div>
  )
}
