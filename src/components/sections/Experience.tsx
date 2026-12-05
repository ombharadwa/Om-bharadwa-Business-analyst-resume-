import { experience } from '../../data/resume'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { Tag } from '../ui/Chip'

export function Experience() {
  return (
    <Section
      id="experience"
      index="01"
      label="Career"
      heading={
        <>
          Four years of turning
          <br />
          <span className="italic text-accent">ambiguity into shipped software.</span>
        </>
      }
      intro="Public-sector e-governance, life-sciences platforms and a founder-built AI company — each role documented below as a ledger entry: scope, contribution, outcome."
    >
      <ol className="border-t border-line">
        {experience.map((role, i) => (
          <Reveal as="li" key={`${role.company}-${role.period}`} delay={i * 0.05}>
            <article className="ledger-row group grid gap-x-8 gap-y-5 border-b border-line py-8 pl-0 transition-colors duration-500 hover:bg-surface/40 md:grid-cols-12 md:py-10 md:pl-5">
              {/* Meta column */}
              <div className="md:col-span-3">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-fg-faint">
                  {role.period}
                </p>
                <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-fg-muted">
                  {role.location}
                </p>
                {role.badge ? (
                  <span className="mt-3 inline-flex items-center rounded-xs bg-accent-soft px-2 py-[3px] font-mono text-[9.5px] uppercase tracking-[0.16em] text-accent">
                    {role.badge}
                  </span>
                ) : null}
              </div>

              {/* Body column */}
              <div className="md:col-span-9">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="display text-[clamp(1.35rem,2.4vw,1.85rem)] font-normal text-fg">
                    {role.company}
                  </h3>
                  <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
                  <p className="text-[13px] text-fg-muted">{role.role}</p>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {role.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-[13.5px] leading-[1.7] text-fg-muted">
                      <span
                        aria-hidden="true"
                        className="mt-[9px] size-1 shrink-0 rounded-full bg-accent/70"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {role.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
