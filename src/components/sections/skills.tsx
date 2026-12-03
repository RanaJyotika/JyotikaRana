import { motion } from 'motion/react'
import { Code2, Database, Rocket, Server } from 'lucide-react'
import { Section, SectionHeading, Reveal } from '../ui/section'
import { SpotlightCard } from '../ui/cards'
import { Marquee } from '../ui/effects'
import { TechIcon } from '../ui/tech-icon'
import { skillGroups } from '../../data/portfolio'

const groupIcons = [Code2, Server, Database, Rocket]

export function Skills() {
  const all = skillGroups.flatMap((g) => g.items)
  const half = Math.ceil(all.length / 2)

  return (
    <Section id="skills" className="overflow-hidden">
      <SectionHeading
        index="02"
        eyebrow="Tech stack"
        title="Tools I use to bring ideas to life."
        subtitle="From the first pixel to the production database, here's the toolkit I reach for every day."
      />

      {/* Marquee rows bleed to the edges */}
      <Reveal className="relative -mx-5 mb-14 space-y-4 md:-mx-8">
        <Marquee duration={45}>
          {all.slice(0, half).map((n) => (
            <TechPill key={n} name={n} />
          ))}
        </Marquee>
        <Marquee duration={45} reverse>
          {all.slice(half).map((n) => (
            <TechPill key={n} name={n} />
          ))}
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-bg md:w-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-bg md:w-40" />
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((g, i) => {
          const Icon = groupIcons[i % groupIcons.length]
          return (
            <Reveal key={g.title} delay={i * 0.08}>
              <SpotlightCard className="h-full" innerClassName="p-6">
                <div className="grid size-11 place-items-center rounded-xl border border-line bg-bg text-accent">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold">{g.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{g.blurb}</p>
                <motion.ul
                  className="mt-5 flex flex-wrap gap-2"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.2 } } }}
                >
                  {g.items.map((item) => (
                    <motion.li
                      key={item}
                      variants={{ hidden: { opacity: 0, y: 10, scale: 0.8 }, show: { opacity: 1, y: 0, scale: 1 } }}
                      whileHover={{ y: -3, scale: 1.06 }}
                      whileTap={{ scale: 0.92 }}
                      className="flex items-center gap-1.5 rounded-lg border border-line bg-bg/70 px-2.5 py-1.5 text-xs font-medium"
                    >
                      <TechIcon name={item} className="size-3.5" />
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>
              </SpotlightCard>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

function TechPill({ name }: { name: string }) {
  return (
    <div className="group/pill flex items-center gap-3 rounded-2xl border border-line bg-card px-5 py-3.5 transition-colors hover:border-accent/50">
      <TechIcon name={name} className="size-6 transition-transform duration-300 group-hover/pill:scale-125 group-hover/pill:rotate-12" />
      <span className="font-medium whitespace-nowrap">{name}</span>
    </div>
  )
}
