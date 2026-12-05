import { certifications, education, languages } from '../../data/resume'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

export function Education() {
  return (
    <Section
      id="education"
      index="06"
      label="Foundation"
      heading={
        <>
          Credentials &amp;
          <br />
          <span className="italic text-accent">continuous learning.</span>
        </>
      }
      intro="A computer-engineering base, five certifications, and three working languages."
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Education */}
        <div className="lg:col-span-5">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-faint">
            Education
          </h3>
          <div className="mt-4 border-t border-line">
            {education.map((e, i) => (
              <Reveal key={e.degree} delay={i * 0.06}>
                <div className="ledger-row flex items-start justify-between gap-4 border-b border-line py-5 pl-0 transition-colors duration-500 hover:bg-surface/40 md:pl-4">
                  <div>
                    <p className="display text-[18px] leading-tight text-fg">{e.degree}</p>
                    <p className="mt-1.5 text-[12.5px] text-fg-muted">{e.school}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[10.5px] tracking-[0.14em] text-accent">
                    {e.year}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Languages */}
          <h3 className="mt-10 font-mono text-[10px] uppercase tracking-[0.2em] text-fg-faint">
            Languages
          </h3>
          <div className="mt-4 space-y-4">
            {languages.map((l, i) => (
              <Reveal key={l.name} delay={i * 0.06}>
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-[13px] text-fg">{l.name}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.13em] text-fg-faint">
                      {l.level}
                    </span>
                  </div>
                  <div className="mt-2 h-px w-full bg-line">
                    <div
                      className="h-px bg-accent"
                      style={{ width: `${l.width}%` }}
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="lg:col-span-7">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-faint">
            Certifications
          </h3>
          <div className="mt-4 border-t border-line">
            {certifications.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.05}>
                <div className="ledger-row flex items-baseline justify-between gap-4 border-b border-line py-4 pl-0 transition-colors duration-500 hover:bg-surface/40 md:pl-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[9.5px] tracking-[0.16em] text-fg-faint">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="text-[13.5px] leading-snug text-fg">{c.name}</p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-faint">
                        {c.issuer}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[10.5px] tracking-[0.14em] text-fg-muted">
                    {c.year}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
