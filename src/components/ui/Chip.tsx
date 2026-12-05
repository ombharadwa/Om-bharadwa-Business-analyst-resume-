import type { ReactNode } from 'react'

/** Square-cornered mono tag — the ledger's "stamp". */
export function Tag({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-xs border border-line px-2 py-[3px] font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted ${className}`}
    >
      {children}
    </span>
  )
}

/** Accent-filled stamp for emphasis. */
export function Stamp({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-xs bg-accent px-2 py-[3px] font-mono text-[10px] uppercase tracking-[0.14em] text-accent-ink ${className}`}
    >
      {children}
    </span>
  )
}
