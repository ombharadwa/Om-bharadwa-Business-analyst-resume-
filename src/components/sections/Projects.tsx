import { ArrowUpRight } from 'lucide-react'
import {
  personalProjects,
  professionalProjects,
  stateProgramme,
  type Project,
} from '../../data/resume'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { Stamp, Tag } from '../ui/Chip'

function ProjectEntry({ project, delay = 0 }: { project: Project; delay?: number }) {
  return (
    <Reveal delay={delay}>
      <article className="ledger-row group border-b border-line py-8 pl-0 transition-colors duration-500 hover:bg-surface/40 md:pl-5">
        <div className="grid gap-x-8 gap-y-4 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
              {project.index}
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.13em] text-fg-faint">
              {project.domain}
            </p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.13em] text-fg-muted">
              {project.meta}
            </p>
          </div>

          <div className="md:col-span-9">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h3 className="display max-w-[38ch] text-[clamp(1.25rem,2.2vw,1.7rem)] font-normal leading-[1.15] text-fg">
                {project.name}
              </h3>
              <Tag className="shrink-0">{project.badge}</Tag>
            </div>

            <ul className="mt-4 space-y-2">
              {project.bullets.map((b) => (
                <li key={b} className="flex gap-3 text-[13px] leading-[1.7] text-fg-muted">
                  <span
                    aria-hidden="true"
                    className="mt-[8px] h-px w-2.5 shrink-0 bg-accent/60"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            {project.tech ? (
              <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-fg-faint">
                {project.tech}
              </p>
            ) : null}

            {project.links?.length ? (
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {project.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="link-draw inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent"
                  >
                    {l.label}
                    <ArrowUpRight size={11} />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export function Projects() {
  return (
    <Section
      id="projects"
      index="04"
      label="Work"
      heading={
        <>
          Built, documented,
          <br />
          <span className="italic text-accent">and shipped.</span>
        </>
      }
      intro="Two founder-built products, four enterprise platforms, and a state programme spanning nine government portals."
    >
      {/* Personal */}
      <div className="mb-4 flex items-center gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-faint">
          Independent products
        </span>
        <span className="h-px flex-1 bg-line" />
      </div>
      <div className="border-t border-line">
        {personalProjects.map((p, i) => (
          <ProjectEntry key={p.name} project={p} delay={i * 0.05} />
        ))}
      </div>

      {/* Professional */}
      <div className="mb-4 mt-14 flex items-center gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-faint">
          Enterprise delivery
        </span>
        <span className="h-px flex-1 bg-line" />
      </div>
      <div className="border-t border-line">
        {professionalProjects.map((p, i) => (
          <ProjectEntry key={p.name} project={p} delay={i * 0.04} />
        ))}
      </div>

      {/* State programme */}
      <Reveal delay={0.08} className="mt-14">
        <div className="border border-line bg-surface/40">
          <div className="border-b border-line p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <Stamp>{stateProgramme.index}</Stamp>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-faint">
                {stateProgramme.domain}
              </span>
            </div>
            <h3 className="display mt-4 max-w-[30ch] text-[clamp(1.5rem,3vw,2.2rem)] font-normal leading-[1.1] text-fg">
              {stateProgramme.name}
            </h3>
            <p className="mt-4 max-w-3xl text-[13.5px] leading-[1.7] text-fg-muted">
              {stateProgramme.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-faint">
              <span>{stateProgramme.badge}</span>
              <span className="size-1 rounded-full bg-line-strong" />
              <span>{stateProgramme.meta}</span>
              <span className="size-1 rounded-full bg-line-strong" />
              <span>{stateProgramme.subprojects.length} portals</span>
            </div>
          </div>

          <ol className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {stateProgramme.subprojects.map((sp, i) => (
              <li key={sp.name} className="bg-bg p-5 transition-colors duration-500 hover:bg-card">
                <span className="font-mono text-[9.5px] tracking-[0.18em] text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h4 className="mt-2 text-[13px] font-medium leading-snug text-fg">{sp.name}</h4>
                <p className="mt-2 text-[12px] leading-[1.6] text-fg-muted">{sp.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </Section>
  )
}
