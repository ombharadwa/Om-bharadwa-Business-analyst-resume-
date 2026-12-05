import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { skillTabs } from '../../data/resume'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

export function Skills() {
  const [active, setActive] = useState(skillTabs[0].id)
  const current = skillTabs.find((t) => t.id === active) ?? skillTabs[0]

  return (
    <Section
      id="skills"
      index="05"
      label="Stack"
      heading={
        <>
          Tools I actually
          <br />
          <span className="italic text-accent">work in.</span>
        </>
      }
      intro="Filter by discipline. Everything listed here has been used on a real engagement or shipped product."
    >
      <Reveal>
        <div
          role="tablist"
          aria-label="Skill categories"
          className="flex flex-wrap gap-1.5 border-b border-line pb-4"
        >
          {skillTabs.map((tab) => {
            const isActive = tab.id === active
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`skills-panel-${tab.id}`}
                id={`skills-tab-${tab.id}`}
                onClick={() => setActive(tab.id)}
                className={`relative rounded-xs px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                  isActive ? 'text-accent-ink' : 'text-fg-muted hover:text-fg'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-tab-bg"
                    className="absolute inset-0 rounded-xs bg-accent"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </Reveal>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          id={`skills-panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`skills-tab-${current.id}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3"
        >
          {current.groups.map((group) => (
            <div key={group.title} className="bg-bg p-5 sm:p-6">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 text-[12.5px] leading-[1.55] text-fg-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[7px] size-1 shrink-0 rounded-full bg-line-strong"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </Section>
  )
}
