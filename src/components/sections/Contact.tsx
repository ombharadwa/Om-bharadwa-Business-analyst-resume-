import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState } from 'react'
import { profile } from '../../data/resume'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'

type Status = 'idle' | 'sent'

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [copied, setCopied] = useState(false)

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Project enquiry — ${name || 'Website visitor'}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('sent')
    setName('')
    setEmail('')
    setMessage('')
    window.setTimeout(() => setStatus('idle'), 6000)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <Section
      id="contact"
      index="08"
      label="Contact"
      heading={
        <>
          Let&apos;s scope
          <br />
          <span className="italic text-accent">something real.</span>
        </>
      }
      intro="Open to business-analysis, product-owner and digital-transformation engagements — public sector, life sciences, or AI product work."
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Details */}
        <Reveal className="min-w-0 lg:col-span-5">
          <div className="border border-line bg-card/60">
            <div className="border-b border-line px-5 py-4">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-fg-faint">
                Direct lines
              </p>
            </div>

            <div className="divide-y divide-line">
              <div className="flex items-start gap-3 px-5 py-4">
                <Mail size={14} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-fg-faint">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="link-draw mt-1 block break-all text-[13px] text-fg"
                  >
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={copied ? 'Email copied' : 'Copy email address'}
                  className="grid size-7 shrink-0 place-items-center rounded-xs border border-line text-fg-faint transition-colors duration-300 hover:border-line-strong hover:text-fg"
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                </button>
              </div>

              <div className="flex items-start gap-3 px-5 py-4">
                <Phone size={14} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-fg-faint">
                    Phone
                  </p>
                  <a
                    href={profile.phoneHref}
                    className="link-draw mt-1 block text-[13px] text-fg"
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 px-5 py-4">
                <MapPin size={14} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-fg-faint">
                    Based in
                  </p>
                  <p className="mt-1 text-[13px] text-fg">{profile.location}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 border-t border-line px-3 py-2.5">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-xs px-2 py-1.5 font-mono text-[10px] uppercase tracking-[0.13em] text-fg-muted transition-colors duration-300 hover:text-accent"
              >
                <LinkedinIcon size={13} />
                LinkedIn
                <ArrowUpRight size={10} />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-xs px-2 py-1.5 font-mono text-[10px] uppercase tracking-[0.13em] text-fg-muted transition-colors duration-300 hover:text-accent"
              >
                <GithubIcon size={13} />
                GitHub
                <ArrowUpRight size={10} />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Form */}
        <Reveal delay={0.08} className="min-w-0 lg:col-span-7">
          <form onSubmit={onSubmit} className="min-w-0 border border-line bg-card/60 p-5 sm:p-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                id="contact-name"
                label="Your name"
                value={name}
                onChange={setName}
                placeholder="Jane Doe"
                required
              />
              <Field
                id="contact-email"
                label="Email"
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="jane@company.com"
                required
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-fg-faint"
              >
                What are you working on?
              </label>
              <textarea
                id="contact-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={5}
                placeholder="A short brief — the problem, the timeline, and what success looks like."
                className="mt-2 w-full resize-y rounded-xs border border-line bg-bg px-3.5 py-3 text-[13.5px] leading-relaxed text-fg placeholder:text-fg-faint focus:border-accent focus:outline-none"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="group inline-flex items-center gap-2.5 rounded-xs bg-accent px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em] text-accent-ink transition-transform duration-300 hover:-translate-y-0.5"
              >
                <Send
                  size={13}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
                Send message
              </button>

              <p
                role="status"
                aria-live="polite"
                className={`font-mono text-[10px] uppercase tracking-[0.13em] transition-opacity duration-300 ${
                  status === 'sent' ? 'text-accent opacity-100' : 'opacity-0'
                }`}
              >
                Opening your mail client…
              </p>
            </div>

            <p className="mt-4 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.12em] text-fg-faint">
              This form opens your mail client — no data is stored or sent to a server.
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}

type FieldProps = {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: string
  required?: boolean
}

function Field({ id, label, value, onChange, placeholder, type = 'text', required }: FieldProps) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-fg-faint"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="mt-2 w-full rounded-xs border border-line bg-bg px-3.5 py-2.5 text-[13.5px] text-fg placeholder:text-fg-faint focus:border-accent focus:outline-none"
      />
    </div>
  )
}
