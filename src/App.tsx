import { MotionConfig } from 'motion/react'
import { ThemeProvider } from './lib/theme'
import { ClickSpark, ScrollProgress } from './components/ui/effects'
import { SmoothCursor } from './components/ui/cursor'
import { Navbar } from './components/sections/navbar'
import { Hero } from './components/sections/hero'
import { About } from './components/sections/about'
import { Skills } from './components/sections/skills'
import { Experience } from './components/sections/experience'
import { Education } from './components/sections/education'
import { Projects } from './components/sections/projects'
import { Contact, Footer } from './components/sections/contact'

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="noise relative min-h-screen">
          <a
            href="#about"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
          >
            Skip to content
          </a>
          <ScrollProgress />
          <SmoothCursor />
          <ClickSpark />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Education />
            <Projects />
            <Contact />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </ThemeProvider>
  )
}
