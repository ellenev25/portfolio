import type { ReactNode } from 'react'

interface PillBadgeProps {
  children: ReactNode
  variant?: 'lotus' | 'outline'
  className?: string
}

export function PillBadge({
  children,
  variant = 'lotus',
  className = '',
}: PillBadgeProps) {
  const styles =
    variant === 'lotus'
      ? 'bg-lotus text-ink border border-rio-red/45'
      : 'bg-sea-salt text-ink border border-rio-red/50'

  return (
    <span
      className={`inline-flex items-center rounded-full px-4 py-1 text-xs font-semibold tracking-wide shadow-[0_2px_8px_rgba(138,34,50,0.06)] ${styles} ${className}`}
    >
      {children}
    </span>
  )
}
