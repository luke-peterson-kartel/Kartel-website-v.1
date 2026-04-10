import type { ReactNode } from 'react'

interface SectionHeadlineProps {
  children: ReactNode
  className?: string
}

export function SectionHeadline({ children, className = '' }: SectionHeadlineProps) {
  return (
    <h2
      className={`text-[clamp(28px,3vw,40px)] font-light leading-[1.15] tracking-tight ${className}`}
    >
      {children}
    </h2>
  )
}
