import { achievements, marqueeItems } from '../../data/resume'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

export function Achievements() {
  return (
    <Section
      id="achievements"
      index="03"
      label="Impact"
      heading={
        <>
          Measured, not <span className="italic text-accent">claimed.</span>
        </>
      }
      intro="Seven outcomes with a number attached — rework reduced, defects eliminated, contracts won."
    >
      <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => (
          <Reveal
            key={a.title}
            delay={i * 0.04}
            className="group relative flex flex-col justify-between bg-bg p-6 transition-colors duration-500 hover:bg-surface/60 sm:p-7"
          >
            <div>
              <p className="display text-[clamp(2.4rem,5vw,3.4rem)] font-light leading-none text-accent">
                {a.value}
              </p>
              <h3 className="mt-4 text-[14px] font-medium leading-snug text-fg">{a.title}</h3>
            </div>
            <p className="mt-3 text-[12.5px] leading-[1.65] text-fg-muted">{a.description}</p>
          </Reveal>
        ))}
      </div>

      {/* Marquee strip */}
      <Reveal delay={0.12} className="mt-10">
        <div className="relative overflow-hidden border-y border-line py-3.5">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent"
            aria-hidden="true"
          />
          <div className="marquee-track" aria-hidden="true">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center">
                {marqueeItems.map((item) => (
                  <span
                    key={`${dup}-${item}`}
                    className="flex items-center gap-5 whitespace-nowrap px-5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-fg-faint"
                  >
                    {item}
                    <span className="size-1 rounded-full bg-accent/50" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
