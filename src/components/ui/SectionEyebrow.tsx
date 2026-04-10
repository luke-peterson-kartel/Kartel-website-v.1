import type { ReactNode } from 'react'

interface SectionEyebrowProps {
  children: ReactNode
  variant?: 'light' | 'dark'
  className?: string
}

export function SectionEyebrow({ children, variant = 'light', className = '' }: SectionEyebrowProps) {
  return (
    <div
      className={`font-mono text-[10px] tracking-[0.18em] uppercase ${
        variant === 'dark' ? 'text-[#4d8fff]' : 'text-blue'
      } ${className}`}
    >
      {children}
    </div>
  )
}
