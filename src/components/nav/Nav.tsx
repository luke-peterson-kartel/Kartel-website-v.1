import { Link } from 'react-router-dom'
import { ROUTES } from '@/config/routes'

interface NavLink {
  label: string
  href: string
}

interface NavProps {
  variant?: 'light' | 'dark'
  links?: NavLink[]
}

const defaultLightLinks: NavLink[] = [
  { label: 'How it works', href: '#how' },
  { label: 'The Stack', href: '#stack' },
  { label: 'Platform', href: ROUTES.PLATFORM },
]

const defaultDarkLinks: NavLink[] = [
  { label: 'Home', href: ROUTES.HOME },
  { label: 'CIP', href: '#cip' },
  { label: 'IPO', href: '#ipo' },
  { label: 'GP', href: '#gp' },
]

export function Nav({ variant = 'light', links }: NavProps) {
  const isDark = variant === 'dark'
  const navLinks = links ?? (isDark ? defaultDarkLinks : defaultLightLinks)

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-100 flex items-center justify-between px-12 h-16 backdrop-blur-[12px] border-b ${
        isDark
          ? 'bg-navy-deep/[0.92] border-white/[0.07]'
          : 'bg-offwhite/[0.88] border-border-light'
      }`}
    >
      <Link
        to={ROUTES.HOME}
        className={`font-mono text-[15px] font-medium tracking-[0.06em] no-underline ${
          isDark ? 'text-white' : 'text-navy'
        }`}
      >
        KARTEL
      </Link>

      <ul className="flex items-center gap-7 list-none">
        {navLinks.map((link) => {
          const isInternal = link.href.startsWith('/')
          const isHash = link.href.startsWith('#')

          return (
            <li key={link.label}>
              {isInternal ? (
                <Link
                  to={link.href}
                  className={`text-[13px] no-underline transition-colors duration-150 ${
                    isDark
                      ? 'text-white/45 hover:text-white'
                      : 'text-dim hover:text-navy'
                  }`}
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  href={isHash ? link.href : link.href}
                  className={`text-[13px] no-underline transition-colors duration-150 ${
                    isDark
                      ? 'text-white/45 hover:text-white'
                      : 'text-dim hover:text-navy'
                  }`}
                >
                  {link.label}
                </a>
              )}
            </li>
          )
        })}
        <li>
          <Link
            to={ROUTES.HOME}
            className={`text-[13px] font-medium text-white! px-5 py-2 rounded-lg no-underline transition-all duration-150 ${
              isDark
                ? 'bg-blue hover:opacity-85'
                : 'bg-navy hover:bg-blue'
            }`}
          >
            Get started
          </Link>
        </li>
      </ul>
    </nav>
  )
}
