import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { ArrowDown, ArrowRight, Download, Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { Particles } from '../ui/particles'
import { TiltCard } from '../ui/cards'
import { Magnetic } from '../ui/effects'
import { BlurText, BouncyLetters, FlipWords, ShinyText } from '../ui/text'
import { TechIcon } from '../ui/tech-icon'
import { profile } from '../../data/portfolio'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
})

const LENS = 260

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const mx = useMotionValue(-1000)
  const my = useMotionValue(-1000)
  const sx = useSpring(mx, { stiffness: 120, damping: 20 })
  const sy = useSpring(my, { stiffness: 120, damping: 20 })

  const onMove = (e: PointerEvent) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    mx.set(e.clientX - r.left)
    my.set(e.clientY - r.top)
  }

  // Aceternity "Spotlight" + a grid that lights up around the cursor.
  // Both are pre-painted layers moved with GPU transforms (no per-frame repaints).
  const lensX = useTransform(sx, (v) => LENS - v)
  const lensY = useTransform(sy, (v) => LENS - v)

  const socials = [
    { href: profile.socials.github, label: 'GitHub', icon: FaGithub },
    { href: profile.socials.linkedin, label: 'LinkedIn', icon: FaLinkedin },
    { href: `mailto:${profile.email}`, label: 'Email', icon: Mail },
  ].filter((s) => s.href)

  return (
    <section
      id="home"
      ref={ref}
      onPointerMove={onMove}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden px-5 pt-28 pb-24 md:px-8"
    >
      {/* ── Background layers ── */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
        <div className="blob blob-1 animate-blob absolute -top-56 left-[-20%] size-[46rem] md:size-[60rem]" />
        <div className="blob blob-2 animate-blob absolute top-[20%] right-[-25%] size-[40rem] [animation-delay:-6s] md:size-[52rem]" />
        <div className="blob blob-3 animate-blob absolute bottom-[-30%] left-[20%] size-[34rem] [animation-delay:-12s]" />
        {/* glowing grid lens */}
        <motion.div
          className="absolute top-0 left-0 overflow-hidden rounded-full will-change-transform [mask-image:radial-gradient(circle_closest-side,black,transparent)]"
          style={{ x: sx, y: sy, width: LENS * 2, height: LENS * 2, marginLeft: -LENS, marginTop: -LENS }}
        >
          <motion.div className="bg-grid-accent absolute top-0 left-0 h-[1800px] w-screen" style={{ x: lensX, y: lensY }} />
        </motion.div>
        <Particles />
        {/* spotlight */}
        <motion.div
          className="absolute top-0 left-0 size-[1300px] rounded-full will-change-transform [background:radial-gradient(circle_closest-side,rgb(var(--accent-rgb)/0.17),transparent)]"
          style={{ x: sx, y: sy, marginLeft: -650, marginTop: -650 }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        {/* ── Left: intro ── */}
        <div>
          <motion.a
            {...fadeUp(0.1)}
            href="#contact"
            className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-card/80 py-1.5 pr-3 pl-3 text-sm transition-colors hover:border-accent/50"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <ShinyText>{profile.available ? 'Available for new opportunities' : 'Currently heads-down building'}</ShinyText>
            <ArrowRight className="size-3.5 text-muted transition-transform group-hover:translate-x-0.5" />
          </motion.a>

          <h1 className="mt-7 font-display font-bold tracking-tight">
            <span className="flex items-center gap-3 text-2xl font-medium text-muted md:text-3xl">
              <BlurText text="Hi, I'm" by="letter" delay={0.2} />
              <motion.span
                className="inline-block origin-[70%_70%]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, rotate: [0, 18, -8, 18, -4, 12, 0] }}
                transition={{ delay: 0.7, duration: 1.8, rotate: { delay: 1, duration: 1.8, repeat: Infinity, repeatDelay: 3 } }}
                aria-hidden
              >
                👋
              </motion.span>
            </span>
            <BouncyLetters text={profile.name} delay={0.35} className="mt-1 text-[clamp(3.6rem,18vw,8.5rem)] leading-[0.95] [perspective:600px]" />
          </h1>

          <motion.p {...fadeUp(0.9)} className="mt-6 font-display text-xl font-medium sm:text-2xl md:text-3xl">
            <span className="text-fg">{profile.title}</span>
            <span className="mx-2.5 text-accent">/</span>
            <span className="block sm:inline">
              <FlipWords words={profile.roles} className="text-accent-2" />
            </span>
          </motion.p>

          <motion.p {...fadeUp(1.05)} className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted md:text-lg">
            {profile.tagline}
          </motion.p>

          <motion.div {...fadeUp(1.2)} className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
            <Magnetic>
              <a
                href="#projects"
                data-cursor="hover"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-fg px-7 py-3.5 font-medium text-bg shadow-[0_10px_40px_-10px_rgb(var(--accent-rgb)/0.7)] transition-transform active:scale-95"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                View my work
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="group relative inline-flex items-center gap-2 rounded-full border border-line bg-card/80 px-7 py-3.5 font-medium transition-colors hover:border-accent/60 active:scale-95"
              >
                <Download className="size-4 transition-transform group-hover:translate-y-0.5" />
                Résumé
              </a>
            </Magnetic>
          </motion.div>

          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 1.4 } } }}
            className="mt-9 flex items-center gap-2"
          >
            {socials.map(({ href, label, icon: Icon }) => (
              <motion.li key={label} variants={{ hidden: { opacity: 0, y: 12, scale: 0.6 }, show: { opacity: 1, y: 0, scale: 1 } }}>
                <Magnetic strength={0.5}>
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    aria-label={label}
                    className="grid size-11 place-items-center rounded-full border border-line bg-card/80 text-muted transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-fg active:scale-90"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </Magnetic>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* ── Right: tilting code editor ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateX: 20, y: 40 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
          transition={{ delay: 0.6, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[520px]"
        >
          <TiltCard max={9} innerClassName="rounded-2xl">
            <CodeWindow />
            {/* floating chips pop out in 3D */}
            <FloatingChip name="React" className="-top-5 -left-3 sm:-left-8" delay="0s" />
            <FloatingChip name="Node.js" className="top-1/3 -right-3 sm:-right-10" delay="-2s" />
            <FloatingChip name="TypeScript" className="-bottom-5 left-6 sm:left-12" delay="-4s" />
          </TiltCard>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-xs text-muted md:flex"
      >
        scroll
        <span className="grid h-9 w-6 justify-center rounded-full border border-line pt-1.5">
          <motion.span
            className="block h-2 w-1 rounded-full bg-accent"
            animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </span>
        <ArrowDown className="size-3" />
      </motion.a>
    </section>
  )
}

function FloatingChip({ name, className, delay }: { name: string; className: string; delay: string }) {
  return (
    <div className={`absolute z-10 ${className}`} style={{ transform: 'translateZ(70px)' }}>
      <div
        className="animate-float flex items-center gap-2 rounded-xl border border-line bg-card/90 px-3 py-2 text-xs font-medium shadow-xl sm:text-sm"
        style={{ animationDelay: delay }}
      >
        <TechIcon name={name} className="size-4" />
        {name}
      </div>
    </div>
  )
}

// Syntax-highlighted code, typed out character by character.
const K = 'text-accent' // keyword
const V = 'text-accent-2' // variable / function
const S = 'text-emerald-600 dark:text-emerald-400' // string
const P = 'text-muted' // punctuation
const B = 'text-accent-3' // literal
const F = 'text-fg' // property

const code: [string, string][] = [
  ['const ', K], ['jyotika', V], [' = {\n', P],
  ['  role', F], [': ', P], ['"Full Stack Developer"', S], [',\n', P],
  ['  stack', F], [': [', P], ['"React"', S], [', ', P], ['"Node.js"', S], [', ', P], ['"TS"', S], ['],\n', P],
  ['  loves', F], [': [', P], ['"clean code"', S], [', ', P], ['"great UX"', S], ['],\n', P],
  ['  coffee', F], [': ', P], ['Infinity', B], [',\n', P],
  ['  available', F], [': ', P], ['true', B], [',\n', P],
  ['};\n\n', P],
  ['await ', K], ['jyotika', V], ['.', P], ['build', V], ['(', P], ['"something amazing"', S], [');', P],
]
const totalChars = code.reduce((n, [t]) => n + t.length, 0)
const totalLines = code.reduce((n, [t]) => n + (t.match(/\n/g)?.length ?? 0), 0) + 1
// character offset where each token starts
const starts = code.map((_, i) => code.slice(0, i).reduce((n, [t]) => n + t.length, 0))
const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function CodeWindow() {
  const [count, setCount] = useState(() => (prefersReduced() ? totalChars : 0))
  const done = count >= totalChars

  useEffect(() => {
    if (prefersReduced()) return
    let id: ReturnType<typeof setInterval>
    const start = setTimeout(() => {
      id = setInterval(() => {
        setCount((c) => {
          if (c >= totalChars) {
            clearInterval(id)
            return c
          }
          return c + 1
        })
      }, 28)
    }, 1300)
    return () => {
      clearTimeout(start)
      clearInterval(id)
    }
  }, [])

  const typed = code.map(([text, cls], i) => {
    const visible = count - starts[i]
    if (visible <= 0) return null
    const part = text.slice(0, visible)
    return (
      <span key={i} className={cls}>
        {part}
      </span>
    )
  })

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-card/95 shadow-[0_30px_80px_-20px_rgb(var(--accent-rgb)/0.45)]">
      <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-accent/20 via-transparent to-accent-2/20" />
      <div className="relative flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 rounded-md bg-bg/60 px-2.5 py-1 font-mono text-xs text-muted">jyotika.ts</span>
      </div>
      <div className="relative flex gap-4 overflow-x-auto p-4 font-mono text-[11px] leading-6 sm:p-5 sm:text-[13px]">
        <div aria-hidden className="text-right text-muted/50 select-none">
          {Array.from({ length: totalLines }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <pre className="whitespace-pre" aria-label="Code sample describing Jyotika">
          {typed}
          <span className="animate-caret ml-px inline-block h-4 w-[7px] translate-y-[3px] bg-accent" />
        </pre>
      </div>
      <div className="relative flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[11px] text-muted">
        <span className="flex items-center gap-2">
          <span className={`size-2 rounded-full ${done ? 'bg-emerald-500' : 'animate-pulse bg-amber-400'}`} />
          {done ? 'compiled successfully ✓' : 'typing…'}
        </span>
        <span>TypeScript · UTF-8</span>
      </div>
    </div>
  )
}
