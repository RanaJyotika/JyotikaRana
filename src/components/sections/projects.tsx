import { motion } from 'motion/react'
import { ArrowUpRight, Bot, FolderGit2, Phone, ShoppingBag, Sparkles } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { Section, SectionHeading, Reveal } from '../ui/section'
import { SpotlightCard, TiltCard } from '../ui/cards'
import { TechIcon } from '../ui/tech-icon'
import { otherProjects, projects, profile, type MiniProject, type Project } from '../../data/portfolio'
import { cn } from '../../lib/utils'

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        index="05"
        eyebrow="Selected work"
        title="Things I've designed, built & shipped."
        subtitle="A few projects I'm proud of, each one built end to end, from database to deploy."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={(i % 2) * 0.12}>
            <ProjectCard project={p} index={i} />
          </Reveal>
        ))}
      </div>

      {otherProjects.length > 0 && (
        <>
          <Reveal className="mt-20 mb-8 flex items-center gap-4">
            <h3 className="font-display text-2xl font-semibold md:text-3xl">More projects</h3>
            <span className="h-px flex-1 bg-gradient-to-r from-line to-transparent" />
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((p, i) => (
              <Reveal key={p.name} delay={(i % 3) * 0.08} className="h-full">
                <MiniCard project={p} />
              </Reveal>
            ))}
          </div>
        </>
      )}

      <Reveal className="mt-14 flex justify-center">
        <a
          href={profile.socials.github}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 rounded-full border border-line bg-card px-6 py-3 font-medium transition-colors hover:border-accent/60"
        >
          <FaGithub className="size-4" />
          More on GitHub
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </Reveal>
    </Section>
  )
}

function ProjectCard({ project: p, index }: { project: Project; index: number }) {
  const href = p.live ?? p.github
  // Cards without a link render the preview as a plain block (no "View" cursor).
  const Media = (href ? 'a' : 'div') as 'a'
  const linkProps = href
    ? { href, target: '_blank', rel: 'noreferrer', 'data-cursor': 'view', 'aria-label': `Open ${p.name}` }
    : {}
  return (
    <TiltCard max={6} idle={false} className="h-full" innerClassName="h-full rounded-3xl">
      <SpotlightCard className="group/card h-full" innerClassName="flex flex-col">
        <Media
          {...linkProps}
          className="relative block h-56 overflow-hidden sm:h-64"
          style={{ background: `linear-gradient(135deg, ${p.palette[0]}, ${p.palette[1]})` }}
        >
          <div className="bg-grid absolute inset-0 opacity-40 [--grid:rgb(255_255_255/0.15)]" />
          <div className="absolute -top-16 -right-16 size-56 rounded-full bg-white/20 blur-3xl transition-transform duration-700 group-hover/card:scale-150" />
          <span className="absolute top-4 left-5 font-mono text-xs text-white/80">0{index + 1}</span>
          {p.featured && (
            <span className="absolute top-3.5 right-4 flex items-center gap-1 rounded-full bg-black/25 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
              <Sparkles className="size-3" /> Featured
            </span>
          )}
          <div className="absolute inset-x-6 top-12 bottom-0 overflow-hidden rounded-t-xl border border-white/20 bg-black/45 shadow-2xl backdrop-blur-md transition-transform duration-500 ease-out group-hover/card:-translate-y-2 group-hover/card:scale-[1.03] sm:inset-x-10">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
              <span className="size-2 rounded-full bg-white/40" />
              <span className="size-2 rounded-full bg-white/40" />
              <span className="size-2 rounded-full bg-white/40" />
              <span className="ml-2 h-2 w-24 rounded-full bg-white/15" />
            </div>
            <Preview kind={p.kind} palette={p.palette} />
          </div>
        </Media>

        <div className="flex flex-1 flex-col p-6 md:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
              <p className="mt-1 text-sm text-accent">{p.tagline}</p>
              {(p.badge || p.status) && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.badge && (
                    <span className="rounded-full border border-line bg-bg/70 px-2.5 py-0.5 font-mono text-[11px] text-muted">{p.badge}</span>
                  )}
                  {p.status && (
                    <span className="flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] text-amber-600 dark:text-amber-400">
                      <span className="size-1.5 rounded-full bg-current" />
                      {p.status}
                    </span>
                  )}
                </div>
              )}
            </div>
            <div className="flex shrink-0 gap-2">
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${p.name} source code`}
                  className="grid size-10 place-items-center rounded-full border border-line transition-all hover:border-accent/60 hover:text-accent active:scale-90"
                >
                  <FaGithub className="size-4" />
                </a>
              )}
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${p.name} live demo`}
                  className="grid size-10 place-items-center rounded-full bg-fg text-bg transition-transform hover:rotate-45 active:scale-90"
                >
                  <ArrowUpRight className="size-4" />
                </a>
              )}
            </div>
          </div>
          <p className="mt-4 flex-1 text-pretty text-muted">{p.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span key={s} className="flex items-center gap-1.5 rounded-lg border border-line bg-bg/70 px-2.5 py-1 text-xs font-medium">
                <TechIcon name={s} className="size-3.5" />
                {s}
              </span>
            ))}
          </div>
        </div>
      </SpotlightCard>
    </TiltCard>
  )
}

function MiniCard({ project: p }: { project: MiniProject }) {
  return (
    <SpotlightCard className="group/mini h-full" innerClassName="flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-10 place-items-center rounded-xl border border-line bg-bg text-accent transition-transform duration-500 group-hover/mini:-rotate-6 group-hover/mini:scale-110">
          <FolderGit2 className="size-5" />
        </span>
        <div className="flex gap-1.5">
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${p.name} source code`}
              className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-bg hover:text-fg"
            >
              <FaGithub className="size-4" />
            </a>
          )}
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`${p.name} live demo`}
              className="grid size-9 place-items-center rounded-full text-muted transition-all hover:rotate-45 hover:bg-bg hover:text-fg"
            >
              <ArrowUpRight className="size-4" />
            </a>
          )}
        </div>
      </div>
      <h4 className="mt-5 font-display text-lg font-semibold transition-colors group-hover/mini:text-accent">{p.name}</h4>
      <p className="mt-2 flex-1 text-sm text-pretty text-muted">{p.description}</p>
      <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1.5">
        {p.stack.map((s) => (
          <span key={s} className="inline-flex items-center gap-1 font-mono text-[11px] text-muted">
            <TechIcon name={s} className="size-3" />
            {s}
          </span>
        ))}
      </div>
    </SpotlightCard>
  )
}

/* ── Animated mini mock-ups so cards look alive without screenshots ── */

function Preview({ kind, palette }: { kind: Project['kind']; palette: [string, string] }) {
  if (kind === 'editor') return <EditorPreview palette={palette} />
  if (kind === 'shop') return <ShopPreview palette={palette} />
  if (kind === 'dashboard') return <DashboardPreview palette={palette} />
  if (kind === 'landing') return <LandingPreview palette={palette} />
  if (kind === 'bento') return <BentoPreview palette={palette} />
  if (kind === 'voice') return <VoicePreview palette={palette} />
  return <AiPreview palette={palette} />
}

/** A live phone call: pulsing caller avatar, call timer and a talking waveform. */
function VoicePreview({ palette }: { palette: [string, string] }) {
  const bars = [30, 55, 80, 45, 95, 60, 75, 40, 85, 50, 65, 35, 70, 45]
  return (
    <div className="flex flex-col items-center p-4">
      <div className="relative mt-1 grid size-12 place-items-center">
        {[0, 1].map((i) => (
          <motion.span
            key={i}
            className="absolute inset-0 rounded-full"
            style={{ background: palette[0] }}
            animate={{ scale: [1, 1.8], opacity: [0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: i, ease: 'easeOut' }}
          />
        ))}
        <span
          className="relative grid size-12 place-items-center rounded-full text-white"
          style={{ background: `linear-gradient(135deg, ${palette[0]}, ${palette[1]})` }}
        >
          <Phone className="size-5" />
        </span>
      </div>
      <div className="mt-3 h-1.5 w-20 rounded-full bg-white/50" />
      <span className="mt-1.5 font-mono text-[10px] text-white/70">AI agent · on call</span>
      <div className="mt-3 flex h-10 items-center gap-1">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            className="w-1.5 rounded-full"
            style={{ background: i % 2 ? palette[1] : 'rgba(255,255,255,0.8)' }}
            animate={{ height: [`${h * 0.25}%`, `${h}%`, `${h * 0.4}%`, `${h * 0.25}%`] }}
            transition={{ duration: 1.2 + (i % 4) * 0.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.06 }}
          />
        ))}
      </div>
    </div>
  )
}

function EditorPreview({ palette }: { palette: [string, string] }) {
  const lines = [70, 45, 85, 30, 60, 75, 40]
  return (
    <div className="relative space-y-2.5 p-4">
      {lines.map((w, i) => (
        <motion.div
          key={i}
          initial={{ width: 0 }}
          whileInView={{ width: `${w}%` }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.08, duration: 0.6 }}
          className="h-2 rounded-full"
          style={{ background: i % 3 === 0 ? palette[0] : i % 3 === 1 ? palette[1] : 'rgba(255,255,255,0.25)', marginLeft: i % 2 ? 16 : 0 }}
        />
      ))}
      <motion.div
        className="absolute"
        animate={{ x: [40, 140, 90, 40], y: [20, 50, 95, 20] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Cursor color="#f472b6" name="ana" />
      </motion.div>
      <motion.div
        className="absolute"
        animate={{ x: [180, 60, 150, 180], y: [80, 30, 10, 80] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Cursor color="#34d399" name="raj" />
      </motion.div>
    </div>
  )
}

function Cursor({ color, name }: { color: string; name: string }) {
  return (
    <div className="flex items-start">
      <svg width="14" height="14" viewBox="0 0 24 24" fill={color}>
        <path d="M3 2l7 19 2.5-7.5L20 11z" />
      </svg>
      <span className="mt-3 rounded px-1.5 py-0.5 text-[9px] font-medium text-white" style={{ background: color }}>
        {name}
      </span>
    </div>
  )
}

function ShopPreview({ palette }: { palette: [string, string] }) {
  return (
    <div className="relative p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="h-2 w-20 rounded-full bg-white/30" />
        <motion.span
          className="relative grid size-7 place-items-center rounded-full bg-white/15 text-white"
          animate={{ rotate: [0, -12, 12, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 2.5 }}
        >
          <ShoppingBag className="size-3.5" />
          <span className="absolute -top-1 -right-1 grid size-3.5 place-items-center rounded-full bg-white text-[8px] font-bold text-black">3</span>
        </motion.span>
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.12 }}
            className="rounded-lg bg-white/10 p-1.5"
          >
            <motion.div
              className="aspect-square rounded-md"
              style={{ background: `linear-gradient(${120 + i * 60}deg, ${palette[0]}, ${palette[1]})` }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.6 }}
            />
            <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-white/30" />
            <div className="mt-1 h-1.5 w-1/3 rounded-full" style={{ background: palette[1] }} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function DashboardPreview({ palette }: { palette: [string, string] }) {
  const bars = [40, 65, 50, 80, 60, 95, 75]
  return (
    <div className="grid grid-cols-[1fr_auto] gap-3 p-4">
      <div className="flex h-28 items-end gap-1.5">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t"
            style={{ background: `linear-gradient(to top, ${palette[0]}, ${palette[1]})` }}
            initial={{ height: 0 }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            animate={{ opacity: [0.75, 1, 0.75] }}
            transition={{ height: { delay: 0.2 + i * 0.07, type: 'spring', stiffness: 80 }, opacity: { duration: 2.5, repeat: Infinity, delay: i * 0.2 } }}
          />
        ))}
      </div>
      <div className="flex w-16 flex-col gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-md bg-white/10 p-1.5">
            <div className="h-1.5 w-2/3 rounded-full bg-white/30" />
            <div className="mt-1 h-2.5 w-full rounded-full" style={{ background: palette[i % 2] }} />
          </div>
        ))}
      </div>
      <svg viewBox="0 0 200 40" className="col-span-2 h-8 w-full">
        <motion.path
          d="M0 30 L25 22 L50 26 L75 12 L100 18 L125 8 L150 14 L175 4 L200 10"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  )
}

function AiPreview({ palette }: { palette: [string, string] }) {
  const msgs = [
    { me: true, w: '60%' },
    { me: false, w: '80%' },
    { me: true, w: '40%' },
    { me: false, w: '70%' },
  ]
  return (
    <div className="space-y-2 p-4">
      {msgs.map((m, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + i * 0.35 }}
          className={cn('flex items-center gap-2', m.me && 'justify-end')}
        >
          {!m.me && (
            <span className="grid size-5 place-items-center rounded-full text-white" style={{ background: palette[0] }}>
              <Bot className="size-3" />
            </span>
          )}
          <div className="rounded-lg px-2.5 py-2" style={{ width: m.w, background: m.me ? 'rgba(255,255,255,0.18)' : `${palette[1]}55` }}>
            <div className="h-1.5 w-full rounded-full bg-white/50" />
            {!m.me && <div className="mt-1 h-1.5 w-2/3 rounded-full bg-white/30" />}
          </div>
        </motion.div>
      ))}
      <div className="flex items-center gap-1 pl-7">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="size-1.5 rounded-full bg-white/70"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
    </div>
  )
}

/** A tiny landing page with a cursor gliding around and a glow following it. */
function LandingPreview({ palette }: { palette: [string, string] }) {
  const path = { x: [30, 190, 120, 60, 30], y: [40, 30, 100, 80, 40] }
  const t = { duration: 8, repeat: Infinity, ease: 'easeInOut' as const }
  return (
    <div className="relative h-full overflow-hidden p-4">
      <motion.div
        className="pointer-events-none absolute top-0 left-0 -mt-16 -ml-16 size-32 rounded-full"
        style={{ background: `radial-gradient(circle closest-side, ${palette[0]}aa, transparent)` }}
        animate={path}
        transition={t}
      />
      {[[20, 18], [70, 60], [150, 28], [200, 90], [110, 110], [40, 95]].map(([x, y], i) => (
        <motion.span
          key={i}
          className="absolute size-1 rounded-full bg-white/70"
          style={{ left: x, top: y }}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.4 }}
        />
      ))}
      <div className="relative">
        <div className="h-1.5 w-12 rounded-full" style={{ background: palette[1] }} />
        <motion.div
          className="mt-4 h-4 rounded-md bg-white/85"
          initial={{ width: 0 }}
          whileInView={{ width: '62%' }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
        />
        <motion.div
          className="mt-2 h-4 rounded-md"
          style={{ background: `linear-gradient(90deg, ${palette[0]}, ${palette[1]})` }}
          initial={{ width: 0 }}
          whileInView={{ width: '44%' }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.7 }}
        />
        <div className="mt-3 h-1.5 w-1/2 rounded-full bg-white/30" />
        <div className="mt-4 flex gap-2">
          <span className="h-5 w-16 rounded-full bg-white/85" />
          <span className="h-5 w-12 rounded-full border border-white/40" />
        </div>
      </div>
      <motion.div className="absolute top-0 left-0" animate={path} transition={t}>
        <span className="block size-2.5 rounded-full bg-white shadow-[0_0_10px_2px_rgba(255,255,255,0.7)]" />
        <span className="absolute -top-2.5 -left-2.5 size-7 rounded-full border border-white/70" />
      </motion.div>
    </div>
  )
}

/** Bento tiles drifting at different speeds, like a parallax layout. */
function BentoPreview({ palette }: { palette: [string, string] }) {
  const tiles = [
    { c: 'col-span-2 row-span-2', d: 0 },
    { c: '', d: 0.5 },
    { c: '', d: 1 },
    { c: 'col-span-2', d: 1.5 },
    { c: '', d: 2 },
  ]
  return (
    <div className="grid h-full auto-rows-[2.6rem] grid-cols-4 gap-2 p-4">
      {tiles.map((tile, i) => (
        <motion.div
          key={i}
          className={cn('rounded-lg border border-white/15 p-2', tile.c)}
          style={{ background: i === 0 ? `linear-gradient(135deg, ${palette[0]}cc, ${palette[1]}88)` : 'rgba(255,255,255,0.08)' }}
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          animate={{ y: [0, i % 2 ? -4 : 4, 0] }}
          transition={{
            opacity: { delay: 0.15 + i * 0.08 },
            scale: { delay: 0.15 + i * 0.08 },
            y: { duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: tile.d },
          }}
        >
          <div className="h-1.5 w-2/3 rounded-full bg-white/60" />
          {i === 0 && <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-white/35" />}
        </motion.div>
      ))}
    </div>
  )
}
