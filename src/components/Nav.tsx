import { AnimatePresence, motion } from 'motion/react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navSections, profile } from '../data/resume'
import { LogoLockup } from './ui/Logo'

type NavProps = {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  progress: number
  scrolled: boolean
  active: string
}

export function Nav({ theme, onToggleTheme, progress, scrolled, active }: NavProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <>
      {/* Reading progress */}
      <div className="fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent" aria-hidden="true">
        <div
          className="h-full origin-left bg-accent transition-[width] duration-150 ease-out"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'border-b border-line bg-bg/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[84rem] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[72px] lg:px-12">
          <a
            href="#top"
            aria-label={`${profile.name} — back to top`}
            className="rounded-sm"
          >
            <LogoLockup size={34} sublineClassName="hidden sm:block" />
          </a>

          <nav aria-label="Sections" className="hidden items-center gap-0.5 lg:flex">
            {navSections.map((s) => {
              const isActive = active === s.id
              return (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative rounded-xs px-2.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.13em] transition-colors duration-300 ${
                    isActive ? 'text-fg' : 'text-fg-muted hover:text-fg'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-xs bg-accent-soft"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{s.label}</span>
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="grid size-9 place-items-center rounded-xs border border-line text-fg-muted transition-colors duration-300 hover:border-line-strong hover:text-fg"
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-xs bg-fg px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-bg transition-opacity duration-300 hover:opacity-85 sm:inline-flex"
            >
              Hire me
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="grid size-9 place-items-center rounded-xs border border-line text-fg-muted transition-colors duration-300 hover:border-line-strong hover:text-fg lg:hidden"
            >
              <Menu size={16} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div
              className="absolute inset-0 bg-bg/95 backdrop-blur-md"
              onClick={() => setOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              className="relative flex h-full flex-col bg-bg-elev"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex h-16 items-center justify-between border-b border-line px-5">
                <LogoLockup size={32} />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid size-9 place-items-center rounded-xs border border-line text-fg-muted"
                >
                  <X size={16} />
                </button>
              </div>

              <nav aria-label="Sections" className="flex-1 overflow-y-auto px-5 py-6">
                <ul>
                  {navSections.map((s, i) => (
                    <li key={s.id} className="border-b border-line last:border-0">
                      <a
                        href={`#${s.id}`}
                        onClick={() => setOpen(false)}
                        className="flex items-baseline gap-4 py-4"
                      >
                        <span className="font-mono text-[10px] text-fg-faint">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="display text-[26px] text-fg">{s.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="border-t border-line px-5 py-5">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center rounded-xs bg-accent px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-accent-ink"
                >
                  Start a conversation
                </a>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-faint">
                  {profile.location}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
