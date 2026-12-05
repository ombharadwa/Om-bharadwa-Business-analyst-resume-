import { ArrowUpRight, Download, FileText } from 'lucide-react'
import { resumeHref, resumeSpecs } from '../../data/resume'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

export function Resume() {
  return (
    <Section
      id="resume"
      index="07"
      label="Document"
      heading={
        <>
          The full record,
          <br />
          <span className="italic text-accent">on one page.</span>
        </>
      }
      intro="A seven-page PDF covering every role, platform and outcome in detail — formatted for ATS parsing and human reading alike."
    >
      <Reveal>
        <div className="relative overflow-hidden border border-line bg-card">
          <div
            aria-hidden="true"
            className="aurora -right-24 -top-24 size-[26rem]"
            style={{ background: 'var(--glow-1)' }}
          />

          <div className="relative grid gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xs border border-line text-accent">
                  <FileText size={17} />
                </span>
                <div>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-fg-faint">
                    Curriculum vitae
                  </p>
                  <p className="mt-0.5 text-[13px] text-fg">Om_Bharadwa_Resume.pdf</p>
                </div>
              </div>

              <h3 className="display mt-6 max-w-[26ch] text-[clamp(1.6rem,3.2vw,2.4rem)] font-normal leading-[1.08] text-fg">
                Everything above, plus the detail that didn&apos;t fit.
              </h3>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={resumeHref}
                  download
                  className="group inline-flex items-center gap-2.5 rounded-xs bg-accent px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em] text-accent-ink transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <Download
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-y-0.5"
                  />
                  Download PDF
                </a>
                <a
                  href={resumeHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 rounded-xs border border-line-strong px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em] text-fg transition-colors duration-300 hover:border-fg"
                >
                  Open in browser
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <dl className="grid grid-cols-2 gap-px border border-line bg-line">
                {resumeSpecs.map((s) => (
                  <div key={s.label} className="bg-bg p-4">
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-fg-faint">
                      {s.label}
                    </dt>
                    <dd className="display mt-1.5 text-[22px] font-light text-fg">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
