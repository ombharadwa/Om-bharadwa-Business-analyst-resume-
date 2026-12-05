import { useId } from 'react'

type LogoMarkProps = {
  size?: number
  className?: string
}

/**
 * Letterpress-style "OB" seal: a hairline ring, a serif monogram,
 * and an accent node on the ring's upper-right shoulder.
 */
export function LogoMark({ size = 36, className = '' }: LogoMarkProps) {
  const raw = useId()
  const uid = raw.replace(/[^a-zA-Z0-9]/g, '')
  const fillId = `ob-fill-${uid}`
  const ringId = `ob-ring-${uid}`

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`logo-mark shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id={fillId} x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.22" />
          <stop offset="55%" stopColor="var(--accent)" stopOpacity="0.06" />
          <stop offset="100%" stopColor="var(--iris)" stopOpacity="0.16" />
        </linearGradient>
        <linearGradient id={ringId} x1="2" y1="0" x2="38" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--accent)" />
          <stop offset="52%" stopColor="var(--accent)" stopOpacity="0.45" />
          <stop offset="100%" stopColor="var(--iris)" />
        </linearGradient>
      </defs>

      <circle cx="20" cy="20" r="18.4" fill={`url(#${fillId})`} />
      <circle cx="20" cy="20" r="18.4" stroke={`url(#${ringId})`} strokeWidth="1.15" />

      <g
        stroke="var(--fg)"
        strokeWidth="2.1"
        strokeLinejoin="round"
        strokeLinecap="butt"
        vectorEffect="non-scaling-stroke"
      >
        <circle cx="15.7" cy="20" r="6" />
        <path d="M23.7 14v12" />
        <path d="M23.7 14h3a3 3 0 0 1 0 6h-3" />
        <path d="M23.7 20h3.6a3 3 0 0 1 0 6h-3.6" />
      </g>

      <circle className="logo-spark" cx="33" cy="7" r="2.5" fill="var(--accent)" />
    </svg>
  )
}

type LogoLockupProps = {
  size?: number
  className?: string
  sublineClassName?: string
}

export function LogoLockup({ size = 36, className = '', sublineClassName = '' }: LogoLockupProps) {
  return (
    <span className={`logo-lockup flex items-center gap-2.5 ${className}`}>
      <LogoMark size={size} />
      <span className="flex flex-col justify-center leading-none">
        <span className="display text-[19px] font-medium tracking-[-0.02em] text-fg">
          Om <span className="italic font-normal">Bharadwa</span>
        </span>
        <span
          className={`mt-[5px] font-mono text-[8.5px] uppercase tracking-[0.24em] text-fg-muted ${sublineClassName}`}
        >
          Business Analyst
        </span>
      </span>
    </span>
  )
}
