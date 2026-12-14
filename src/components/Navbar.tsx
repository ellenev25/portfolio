import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'OJT Journey', to: '/ojt' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [mobileOpen])

  return (
    <header
      className={`no-print fixed top-0 right-0 left-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isScrolled ? 'px-0 pt-0' : 'px-3 pt-3 sm:px-6 sm:pt-5 lg:px-8 lg:pt-6'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto flex items-center justify-between bg-rio-red text-sea-salt transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isScrolled
            ? 'max-w-full rounded-none px-4 py-3.5 shadow-[0_6px_24px_rgba(138,34,50,0.22)] sm:px-8 sm:py-4.5 lg:px-16 lg:py-5'
            : 'max-w-5xl rounded-full px-5 py-3 shadow-[0_12px_32px_rgba(138,34,50,0.28)] sm:px-8 sm:py-4 lg:px-12 lg:py-5'
        }`}
      >
        {/* Wordmark Logo in Jua */}
        <Link
          to="/"
          className="font-logo text-[1.45rem] tracking-wide text-sea-salt-light transition-transform duration-200 hover:scale-[1.03] sm:text-[1.75rem] lg:text-[1.95rem]"
        >
          {PROFILE.brand}
        </Link>

        {/* Desktop & Tablet Nav Links */}
        <ul className="hidden items-center gap-6 md:flex lg:gap-11">
          {NAV_LINKS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium tracking-wide transition-colors duration-200 lg:text-base ${
                    isActive
                      ? 'font-semibold text-white'
                      : 'text-lotus/90 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute right-0 -bottom-0.5 left-0 h-[2.5px] rounded-full bg-lotus"
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right CTA: View CV */}
        <div className="hidden items-center md:flex">
          <Link
            to="/cv"
            className="rounded-full bg-sea-salt px-5 py-2 text-sm font-bold text-rio-red shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-md active:translate-y-0 lg:px-6 lg:py-2.5 lg:text-[15px]"
          >
            View CV
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-sea-salt transition-colors hover:bg-white/10 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className={`mx-auto mt-2 overflow-hidden border border-lotus/15 bg-rio-red text-sea-salt shadow-2xl md:hidden ${
              isScrolled ? 'mx-3 rounded-2xl' : 'max-w-5xl rounded-3xl'
            }`}
          >
            <div className="flex flex-col gap-1 px-4 py-4 sm:px-6 sm:py-5">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded-xl px-4 py-2 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-white/15 font-semibold text-white'
                        : 'text-lotus hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/cv"
                className="mt-2.5 flex min-h-[44px] items-center justify-center rounded-full bg-sea-salt px-5 py-2.5 text-center text-sm font-bold text-rio-red transition-colors hover:bg-white"
              >
                View CV
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
