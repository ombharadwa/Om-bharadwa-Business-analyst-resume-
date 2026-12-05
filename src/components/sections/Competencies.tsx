import { competencies } from '../../data/resume'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

export function Competencies() {
  return (
    <Section
      id="competencies"
      index="02"
      label="Capability"
      heading={
        <>
          The full <span className="italic text-accent">toolkit</span>,
          <br />
          indexed.
        </>
      }
      intro="Eight disciplines, from consulting strategy through compliance — the working vocabulary behind every engagement."
    >
      <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {competencies.map((group, i) => (
          <Reveal
            key={group.index}
            delay={i * 0.04}
            className="group relative bg-bg p-5 transition-colors duration-500 hover:bg-surface/60 sm:p-6"
          >
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[10px] tracking-[0.18em] text-accent">
                {group.index}
              </span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-fg-faint">
                {group.items.length}
              </span>
            </div>

            <h3 className="display mt-3 text-[19px] leading-tight text-fg">{group.title}</h3>

            <div className="mt-4 h-px w-full bg-line" />

            <ul className="mt-4 space-y-1.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="text-[12.5px] leading-[1.55] text-fg-muted transition-colors duration-300 group-hover:text-fg"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1} className="mt-8">
        <div className="flex flex-col gap-4 border border-line bg-surface/40 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="max-w-2xl">
            <p className="eyebrow">Consulting focus</p>
            <p className="mt-3 text-[14px] leading-[1.7] text-fg-muted">
              Most engagements start with a business case and end with a go-live. In between:
              stakeholder workshops, process redesign, cost-and-effort estimation, and a
              traceability matrix that survives audit.
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 self-start rounded-xs border border-line-strong px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.15em] text-fg transition-colors duration-300 hover:border-accent hover:text-accent sm:self-auto"
          >
            Discuss a project
          </a>
        </div>
      </Reveal>
    </Section>
  )
}
