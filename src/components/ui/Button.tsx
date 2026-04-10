import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'white' | 'ghost' | 'outline' | 'nav-cta'

interface ButtonProps {
  variant?: ButtonVariant
  href?: string
  onClick?: () => void
  children: ReactNode
  className?: string
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'inline-flex items-center gap-2 bg-navy text-white text-sm font-medium px-7 py-3.5 rounded-[10px] no-underline tracking-tight transition-all duration-200 hover:bg-blue hover:-translate-y-px cursor-pointer border-none',
  secondary:
    'inline-flex items-center gap-1.5 text-sm text-dim no-underline px-1 py-3.5 rounded-[10px] transition-colors duration-150 hover:text-navy cursor-pointer border-none bg-none',
  white:
    'inline-flex items-center gap-2 bg-white text-navy text-sm font-medium px-7 py-3.5 rounded-[10px] no-underline tracking-tight transition-all duration-200 hover:-translate-y-px cursor-pointer border-none',
  ghost:
    'inline-flex items-center gap-2 text-sm text-white/60 no-underline px-5 py-3 rounded-[10px] border border-white/15 transition-all duration-200 hover:text-white hover:border-white/30 cursor-pointer bg-transparent',
  outline:
    'inline-flex items-center gap-2 text-sm text-white/60 no-underline px-5 py-3 rounded-[10px] border border-white/15 transition-all duration-200 hover:text-white hover:border-white/30 cursor-pointer bg-transparent',
  'nav-cta':
    'text-[13px] font-medium text-white px-5 py-2 rounded-lg no-underline transition-all duration-150 bg-navy hover:bg-blue',
}

export function Button({ variant = 'primary', href, onClick, children, className = '' }: ButtonProps) {
  const classes = `${variantClasses[variant]} ${className}`

  if (href?.startsWith('/')) {
    return (
      <Link to={href} className={classes}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  )
}
