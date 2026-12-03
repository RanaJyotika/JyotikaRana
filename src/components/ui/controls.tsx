import { createContext, useContext, useRef, type ReactNode } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'motion/react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../lib/theme'
import { useFinePointer } from '../../lib/hooks'
import { cn } from '../../lib/utils'

/** Magic UI "Animated Theme Toggler": circular reveal from the button. */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme()
  const ref = useRef<HTMLButtonElement>(null)
  return (
    <button
      ref={ref}
      type="button"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      onClick={() => {
        const r = ref.current?.getBoundingClientRect()
        toggle(r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : undefined)
      }}
      className={cn(
        'relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full border border-line bg-card/70 text-fg transition-colors hover:border-accent/60',
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: -24, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: 24, rotate: 90, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {theme === 'dark' ? <Moon className="size-[18px]" /> : <Sun className="size-[18px]" />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

const DockContext = createContext<MotionValue<number> | null>(null)

/** Magic UI "Dock": icons magnify as the cursor passes over them. */
export function Dock({ children, className }: { children: ReactNode; className?: string }) {
  const mouseX = useMotionValue(Infinity)
  return (
    <DockContext.Provider value={mouseX}>
      <motion.div
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className={cn(
          'flex h-[68px] w-max items-end gap-3 rounded-2xl border border-line bg-card/70 px-3 pb-3 backdrop-blur-md',
          className,
        )}
      >
        {children}
      </motion.div>
    </DockContext.Provider>
  )
}

export function DockIcon({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  const mouseX = useContext(DockContext)!
  const fine = useFinePointer()
  const ref = useRef<HTMLAnchorElement>(null)
  const distance = useTransform(mouseX, (v) => {
    const b = ref.current?.getBoundingClientRect()
    return b ? v - b.left - b.width / 2 : Infinity
  })
  const target = useTransform(distance, [-140, 0, 140], [44, 70, 44])
  const size = useSpring(target, { mass: 0.1, stiffness: 160, damping: 12 })
  const external = href.startsWith('http')

  return (
    <motion.a
      ref={ref}
      href={href}
      aria-label={label}
      title={label}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      style={fine ? { width: size, height: size } : { width: 44, height: 44 }}
      whileTap={{ scale: 0.85 }}
      className="group relative grid aspect-square place-items-center rounded-full border border-line bg-bg/80 text-fg transition-colors hover:border-accent/60 hover:text-accent"
    >
      {children}
      <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md border border-line bg-card px-2 py-0.5 font-mono text-[11px] text-fg opacity-0 transition-opacity group-hover:opacity-100">
        {label}
      </span>
    </motion.a>
  )
}
