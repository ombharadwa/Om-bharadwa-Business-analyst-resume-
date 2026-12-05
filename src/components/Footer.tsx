import { ArrowUp } from 'lucide-react'
import { navSections, profile, resumeHref } from '../data/resume'
import { LogoMark } from './ui/Logo'
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg-elev">
      <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12">
        {/* Oversized wordmark */}
        <div className="pt-14 md:pt-20">
          <p className="eyebrow">End of record</p>
          <h2 className="display mt-5 text-[clamp(3rem,13vw,10rem)] font-light leading-[0.82] text-fg">
            Om <span className="italic text-accent">Bharadwa</span>
          </h2>
          <p className="mt-5 max-w-xl text-[13.5px] leading-[1.7] text-fg-muted">
            {profile.shortTitle} — {profile.location}. Available for consulting engagements and
            full-time roles.
          </p>
        </div>

        <div className="rule mt-12" />

        <div className="grid gap-8 py-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-fg-faint">
              Navigate
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
              {navSections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="link-draw text-[12.5px] text-fg-muted transition-colors duration-300 hover:text-fg"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-fg-faint">
              Reach out
            </p>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="link-draw break-all text-[12.5px] text-fg-muted transition-colors duration-300 hover:text-fg"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.phoneHref}
                  className="link-draw text-[12.5px] text-fg-muted transition-colors duration-300 hover:text-fg"
                >
                  {profile.phone}
                </a>
              </li>
              <li>
                <a
                  href={resumeHref}
                  download
                  className="link-draw text-[12.5px] text-fg-muted transition-colors duration-300 hover:text-fg"
                >
                  Download résumé
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-fg-faint">
              Elsewhere
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-[12.5px] text-fg-muted transition-colors duration-300 hover:text-accent"
              >
                <LinkedinIcon size={13} />
                {profile.linkedinLabel}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-[12.5px] text-fg-muted transition-colors duration-300 hover:text-accent"
              >
                <GithubIcon size={13} />
                {profile.githubLabel}
              </a>
            </div>

            <a
              href="#top"
              className="group mt-6 inline-flex items-center gap-2 rounded-xs border border-line px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted transition-colors duration-300 hover:border-line-strong hover:text-fg"
            >
              <ArrowUp
                size={12}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
              Back to top
            </a>
          </div>
        </div>

        <div className="rule" />

        <div className="flex flex-col items-start justify-between gap-3 py-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <LogoMark size={18} />
            <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-fg-faint">
              © {year} {profile.name} · All rights reserved
            </p>
          </div>
          <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-fg-faint">
            Designed &amp; built with React · Vite · Tailwind
          </p>
        </div>
      </div>
    </footer>
  )
}
