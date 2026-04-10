import type { ReactNode } from 'react'

type TagVariant = 'light' | 'dark' | 'modal'

interface TagProps {
  children: ReactNode
  variant?: TagVariant
  className?: string
}

const variantClasses: Record<TagVariant, string> = {
  light: 'bg-blue-pale text-blue',
  dark: 'bg-white/[0.08] text-white/60',
  modal: 'bg-white/[0.06] text-white/50',
}

export function Tag({ children, variant = 'light', className = '' }: TagProps) {
  return (
    <span
      className={`inline-block font-mono text-[10px] tracking-[0.08em] px-3 py-1.5 rounded-full ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
