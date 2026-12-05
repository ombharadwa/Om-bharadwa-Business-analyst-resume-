import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type SectionProps = {
  id: string
  /** Small mono label, e.g. "01 — Career" */
  index: string
  label: string
  heading: ReactNode
  intro?: string
  children: ReactNode
  className?: string
  /** Optional right-hand column content in the header row */
  aside?: ReactNode
}

/**
 * Editorial section shell: a full-bleed ledger rule, a numbered eyebrow,
 * a large display heading, and an optional right-aligned aside.
 */
export function Section({
  id,
  index,
  label,
  heading,
  intro,
  children,
  className = '',
  aside,
}: SectionProps) {
  return (
    <section id={id} className={`relative scroll-mt-20 ${className}`}>
      <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12">
        <div className="rule" />

        <Reveal className="grid gap-x-10 gap-y-6 py-10 md:grid-cols-12 md:py-14">
          <div className="md:col-span-3">
            <p className="eyebrow">
              <span className="text-fg-faint">{index}</span>
              <span className="text-line-strong">/</span>
              {label}
            </p>
          </div>

          <div className="md:col-span-9">
            <h2 className="display text-[clamp(2rem,4.6vw,3.5rem)] text-fg">{heading}</h2>
            {intro ? (
              <p className="mt-4 max-w-2xl text-[14.5px] leading-[1.7] text-fg-muted">{intro}</p>
            ) : null}
            {aside ? <div className="mt-6">{aside}</div> : null}
          </div>
        </Reveal>

        <div className="pb-16 md:pb-24">{children}</div>
      </div>
    </section>
  )
}
