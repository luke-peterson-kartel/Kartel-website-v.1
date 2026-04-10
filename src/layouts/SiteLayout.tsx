import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Nav } from '@/components/nav/Nav'
import { ROUTES } from '@/config/routes'

export function SiteLayout() {
  const location = useLocation()
  const isDarkPage = location.pathname === ROUTES.PLATFORM

  // Scroll to hash anchor after navigation
  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      window.scrollTo(0, 0)
    }
  }, [location])

  return (
    <div className={isDarkPage ? 'bg-navy-deep text-white' : 'bg-offwhite text-navy'}>
      <Nav variant={isDarkPage ? 'dark' : 'light'} />
      <Outlet />
    </div>
  )
}
