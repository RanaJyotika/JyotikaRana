import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { ThemeToggle } from '../ui/controls'
import { cn } from '../../lib/utils'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar() {
  const [active, setActive] = useState('home')
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()

  // Aceternity "Floating Navbar": hide on scroll down, reveal on scroll up.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 20)
    if (!open && y > 300 && y > prev + 4) setHidden(true)
    if (y < prev - 4 || y < 300) setHidden(false)
  })

  // Scroll spy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: hidden ? -120 : 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 30 }}
      className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 md:top-5"
    >
      <nav
        aria-label="Primary"
        className={cn(
          'relative flex w-full max-w-4xl items-center justify-between gap-2 rounded-full border px-2 py-2 transition-all duration-500',
          scrolled || open
            ? 'border-line bg-bg/70 shadow-[0_8px_40px_-12px_rgb(var(--accent-rgb)/0.35)] backdrop-blur-xl'
            : 'border-transparent bg-transparent',
        )}
      >
        <a href="#home" onClick={() => setOpen(false)} className="group flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-base">
          <span className="text-muted transition-colors group-hover:text-accent">&lt;</span>
          <span className="text-gradient animate-gradient font-display text-lg font-bold">Jyotika</span>
          <span className="text-muted transition-colors group-hover:text-accent">/&gt;</span>
        </a>

        <ul className="hidden items-center md:flex">
          {links.slice(1).map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={cn(
                  'relative block rounded-full px-4 py-2 text-sm transition-colors',
                  active === l.id ? 'text-fg' : 'text-muted hover:text-fg',
                )}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-line bg-card"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg transition-transform hover:scale-105 sm:block"
          >
            Hire me
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="grid size-10 place-items-center rounded-full border border-line bg-card/70 md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'x' : 'm'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.96, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, scale: 0.96, filter: 'blur(8px)' }}
              transition={{ duration: 0.3 }}
              className="absolute inset-x-0 top-[calc(100%+0.5rem)] origin-top overflow-hidden rounded-3xl border border-line bg-bg p-3 shadow-2xl md:hidden"
            >
              <motion.ul initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}>
                {links.map((l, i) => (
                  <motion.li key={l.id} variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }}>
                    <a
                      href={`#${l.id}`}
                      onClick={() => setOpen(false)}
                      className={cn(
                        'flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-2xl font-medium transition-colors',
                        active === l.id ? 'bg-card text-fg' : 'text-muted active:bg-card',
                      )}
                    >
                      {l.label}
                      <span className="font-mono text-xs text-accent">0{i}</span>
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}
