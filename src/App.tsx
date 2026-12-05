import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { Achievements } from './components/sections/Achievements'
import { Competencies } from './components/sections/Competencies'
import { Contact } from './components/sections/Contact'
import { Education } from './components/sections/Education'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { Resume } from './components/sections/Resume'
import { Skills } from './components/sections/Skills'
import { navSections } from './data/resume'
import { useTheme } from './hooks/useTheme'
import { useActiveSection, useScrollProgress } from './hooks/useSiteState'

export default function App() {
  const { theme, toggle } = useTheme()
  const { progress, scrolled } = useScrollProgress()
  const active = useActiveSection(navSections.map((s) => s.id))

  return (
    <div className="grain relative min-h-screen bg-bg">
      <a
        href="#experience"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-xs focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-[11px] focus:uppercase focus:tracking-[0.14em] focus:text-accent-ink"
      >
        Skip to content
      </a>

      <Nav
        theme={theme}
        onToggleTheme={toggle}
        progress={progress}
        scrolled={scrolled}
        active={active}
      />

      <main>
        <Hero />
        <Experience />
        <Competencies />
        <Achievements />
        <Projects />
        <Skills />
        <Education />
        <Resume />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
