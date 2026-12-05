import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowDownRight, ArrowUpRight, Download, MapPin } from 'lucide-react'
import { useRef } from 'react'
import { heroStats, profile, resumeHref, typewriterPhrases } from '../../data/resume'
import { useTypewriter } from '../../hooks/useSiteState'
import { Counter } from '../ui/Counter'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '14%'])
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, reduced ? 1 : 0.15])
  const typed = useTypewriter(typewriterPhrases, !reduced)

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-16 lg:pt-[72px]"
    >
      {/* Ambient wash */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="aurora left-[-14%] top-[-8%] size-[46rem]"
          style={{ background: 'var(--glow-1)', animation: 'drift 22s ease-in-out infinite' }}
        />
        <div
          className="aurora right-[-18%] top-[26%] size-[38rem]"
          style={{ background: 'var(--glow-2)', animation: 'drift 28s ease-in-out infinite reverse' }}
        />
        {/* Ledger grid */}
        <div
          className="absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--line) 1px, transparent 1px), linear-gradient(to bottom, var(--line) 1px, transparent 1px)',
            backgroundSize: '96px 96px',
            maskImage: 'radial-gradient(ellipse 90% 70% at 50% 30%, black 20%, transparent 78%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 90% 70% at 50% 30%, black 20%, transparent 78%)',
          }}
        />
      </div>

      <motion.div
        style={{ y, opacity: fade }}
        className="relative mx-auto w-full max-w-[84rem] flex-1 px-5 pt-12 sm:px-8 lg:px-12 lg:pt-16"
      >
        <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-12">
          {/* ── Left: the statement ─────────────────────────────── */}
          <div className="lg:col-span-7 xl:col-span-7">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2"
            >
              <span className="eyebrow">Portfolio · 2026</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-fg-faint">
                <MapPin size={11} aria-hidden="true" />
                {profile.location}
              </span>
            </motion.div>

            <motion.h1
              initial={reduced ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="display mt-6 text-[clamp(3.4rem,11vw,8.5rem)] font-light text-fg"
            >
              Om
              <br />
              <span className="italic font-normal text-accent">Bharadwa</span>
            </motion.h1>

            <motion.div
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.24 }}
              className="mt-7 flex min-h-[1.6em] items-center gap-2 border-l-2 border-accent pl-3.5"
            >
              <span className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-fg-muted sm:text-[12.5px]">
                {typed}
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-[1.05em] w-[2px] bg-accent"
                style={{ animation: 'caret 1.1s step-end infinite' }}
              />
            </motion.div>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 max-w-[46ch] text-[15px] leading-[1.75] text-fg-muted"
            >
              I turn ambiguous public-sector and life-sciences problems into shipped software —
              requirements, process redesign, business cases and UAT, carried all the way through
              go-live.
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-xs bg-accent px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em] text-accent-ink transition-transform duration-300 hover:-translate-y-0.5"
              >
                Start a conversation
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                href={resumeHref}
                download
                className="group inline-flex items-center gap-2.5 rounded-xs border border-line-strong px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em] text-fg transition-colors duration-300 hover:border-fg"
              >
                <Download size={14} className="transition-transform duration-300 group-hover:translate-y-0.5" />
                Résumé
              </a>

              <div className="ml-1 flex items-center gap-1">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn profile"
                  className="grid size-10 place-items-center rounded-xs text-fg-muted transition-colors duration-300 hover:text-accent"
                >
                  <LinkedinIcon size={16} />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub profile"
                  className="grid size-10 place-items-center rounded-xs text-fg-muted transition-colors duration-300 hover:text-accent"
                >
                  <GithubIcon size={16} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* ── Right: the dossier card ─────────────────────────── */}
          <motion.aside
            initial={reduced ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 xl:col-span-4 xl:col-start-9"
          >
            <div className="border border-line bg-card/70 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-fg-faint">
                  Record of impact
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-accent">
                  <span className="size-1.5 rounded-full bg-accent" />
                  Live
                </span>
              </div>

              <dl>
                {heroStats.map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`ledger-row flex items-baseline justify-between gap-4 px-4 py-4 ${
                      i !== heroStats.length - 1 ? 'border-b border-line' : ''
                    }`}
                  >
                    <dt className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.13em] text-fg-muted">
                      {stat.label}
                    </dt>
                    <dd className="display shrink-0 text-[30px] font-light tabular-nums text-fg">
                      <Counter to={stat.value} suffix={stat.suffix} />
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="border-t border-line px-4 py-3.5">
                <p className="font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.14em] text-fg-faint">
                  Founder &amp; CEO · Clarivex.AI
                  <br />
                  Business Analyst · Silver Technologies
                </p>
              </div>
            </div>
          </motion.aside>
        </div>
      </motion.div>

      {/* ── Bottom rail ─────────────────────────────────────────── */}
      <div className="relative mx-auto w-full max-w-[84rem] px-5 pb-6 sm:px-8 lg:px-12">
        <div className="rule mb-4" />
        <div className="flex items-center justify-between gap-4">
          <a
            href="#experience"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted transition-colors duration-300 hover:text-fg"
          >
            <ArrowDownRight
              size={13}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
            />
            Scroll to explore
          </a>
          <p className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-fg-faint sm:block">
            {profile.email}
          </p>
        </div>
      </div>
    </section>
  )
}
