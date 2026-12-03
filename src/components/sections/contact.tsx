import { useState, type FormEvent, type PointerEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUp, Check, Copy, Mail, Send } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { Section, SectionHeading, Reveal } from '../ui/section'
import { SpotlightCard } from '../ui/cards'
import { Dock, DockIcon } from '../ui/controls'
import { Magnetic, Meteors } from '../ui/effects'
import { profile } from '../../data/portfolio'
import { cn } from '../../lib/utils'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <Section id="contact" className="isolate overflow-hidden">
      <Meteors count={16} />
      <div aria-hidden className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />

      <SectionHeading
        index="06"
        eyebrow="Contact"
        title="Let's build something amazing together."
        subtitle="Have a role, a project or just an idea? My inbox is always open. I usually reply within a day."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.25fr]">
        <Reveal>
          <SpotlightCard className="h-full" innerClassName="flex h-full flex-col justify-between gap-10 p-7 md:p-9">
            <div>
              <p className="flex items-center gap-2 font-mono text-sm text-accent">
                <Mail className="size-4" /> email me at
              </p>
              <button
                type="button"
                onClick={copy}
                className="group mt-4 flex w-full items-center justify-between gap-3 rounded-2xl border border-line bg-bg/60 px-4 py-4 text-left transition-colors hover:border-accent/60"
              >
                <span className="truncate font-display text-lg font-medium sm:text-xl">{profile.email}</span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-card">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span key={copied ? 'y' : 'n'} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }}>
                      {copied ? <Check className="size-4 text-emerald-500" /> : <Copy className="size-4 text-muted group-hover:text-fg" />}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </button>
              <p className="mt-2 h-5 font-mono text-xs text-muted" aria-live="polite">
                {copied ? 'Copied to clipboard ✓' : 'Click to copy'}
              </p>
            </div>

            <div>
              <p className="mb-4 font-mono text-sm text-muted">or find me on</p>
              <Dock>
                {profile.socials.github && (
                  <DockIcon href={profile.socials.github} label="GitHub">
                    <FaGithub className="size-1/2" />
                  </DockIcon>
                )}
                {profile.socials.linkedin && (
                  <DockIcon href={profile.socials.linkedin} label="LinkedIn">
                    <FaLinkedin className="size-1/2" />
                  </DockIcon>
                )}
                <DockIcon href={`mailto:${profile.email}`} label="Email">
                  <Mail className="size-1/2" />
                </DockIcon>
              </Dock>
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.12}>
          <SpotlightCard className="h-full" innerClassName="p-7 md:p-9">
            <ContactForm />
          </SpotlightCard>
        </Reveal>
      </div>
    </Section>
  )
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Hello from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <form onSubmit={onSubmit} className="flex h-full flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Your name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
        <Field id="email" type="email" label="Email address" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
      </div>
      <Field id="message" label="Tell me about your project or role…" textarea value={form.message} onChange={(v) => setForm({ ...form, message: v })} />
      <Magnetic className="mt-2 block self-start" strength={0.2}>
        <button
          type="submit"
          className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-accent via-accent-3 to-accent-2 bg-[length:200%_auto] px-7 py-3.5 font-medium text-white transition-[background-position] duration-500 hover:bg-right active:scale-95"
        >
          {sent ? 'Opening your mail app…' : 'Send message'}
          <motion.span animate={sent ? { x: 40, y: -30, opacity: 0 } : { x: 0, y: 0, opacity: 1 }} transition={{ duration: 0.5 }}>
            <Send className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.span>
        </button>
      </Magnetic>
    </form>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  type = 'text',
  textarea,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
  textarea?: boolean
}) {
  const base =
    'peer w-full rounded-2xl border border-line bg-bg/60 px-4 pt-7 pb-2.5 text-base text-fg outline-none transition-[border-color,box-shadow] placeholder:text-transparent focus:border-accent focus:ring-4 focus:ring-accent/15'
  return (
    <div className="relative flex-1">
      {textarea ? (
        <textarea id={id} name={id} required rows={6} placeholder={label} value={value} onChange={(e) => onChange(e.target.value)} className={cn(base, 'h-full min-h-40 resize-none')} />
      ) : (
        <input id={id} name={id} type={type} required placeholder={label} value={value} onChange={(e) => onChange(e.target.value)} className={base} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute top-4.5 left-4 text-muted transition-all duration-200 peer-focus:top-2 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
      >
        {label}
      </label>
    </div>
  )
}

/** Footer with Aceternity-style "Text Hover Effect": the outline lights up under the cursor. */
export function Footer() {
  const [hovered, setHovered] = useState(false)
  const [mask, setMask] = useState({ cx: '50%', cy: '50%' })

  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setMask({ cx: `${((e.clientX - r.left) / r.width) * 100}%`, cy: `${((e.clientY - r.top) / r.height) * 100}%` })
  }

  return (
    <footer className="relative overflow-hidden border-t border-line px-5 pt-14 pb-8 md:px-8">
      <div className="mx-auto max-w-6xl">
        <svg
          viewBox="0 0 400 90"
          className="w-full select-none"
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onPointerMove={onMove}
          aria-hidden
        >
          <defs>
            <linearGradient id="footer-gradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--accent)" />
              <stop offset="50%" stopColor="var(--accent-2)" />
              <stop offset="100%" stopColor="var(--accent-3)" />
            </linearGradient>
            <motion.radialGradient
              id="footer-reveal"
              gradientUnits="userSpaceOnUse"
              r="22%"
              animate={hovered ? mask : { cx: ['10%', '90%', '10%'], cy: '50%' }}
              transition={hovered ? { duration: 0.15 } : { duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            >
              <stop offset="0%" stopColor="white" />
              <stop offset="100%" stopColor="black" />
            </motion.radialGradient>
            <mask id="footer-mask">
              <rect width="100%" height="100%" fill="url(#footer-reveal)" />
            </mask>
          </defs>
          <motion.text
            x="50%"
            y="55%"
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-transparent stroke-fg/15 font-display font-bold"
            style={{ fontSize: 80, strokeWidth: 0.6, fontFamily: "'Space Grotesk', sans-serif" }}
            initial={{ strokeDasharray: 1200, strokeDashoffset: 1200 }}
            whileInView={{ strokeDashoffset: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 3.5, ease: 'easeInOut' }}
          >
            JYOTIKA
          </motion.text>
          <text
            x="50%"
            y="55%"
            textAnchor="middle"
            dominantBaseline="middle"
            stroke="url(#footer-gradient)"
            mask="url(#footer-mask)"
            className="fill-transparent font-display font-bold"
            style={{ fontSize: 80, strokeWidth: 1, fontFamily: "'Space Grotesk', sans-serif" }}
          >
            JYOTIKA
          </text>
        </svg>

        <div className="mt-8 flex flex-col items-center justify-between gap-5 text-sm text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}. Designed & built with <span className="text-accent">♥</span> using React, Tailwind & Motion.
          </p>
          <Magnetic strength={0.4}>
            <a
              href="#home"
              className="group flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 transition-colors hover:border-accent/60 hover:text-fg"
            >
              Back to top
              <ArrowUp className="size-4 transition-transform group-hover:-translate-y-0.5" />
            </a>
          </Magnetic>
        </div>
      </div>
    </footer>
  )
}
