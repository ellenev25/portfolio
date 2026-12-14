import { Link } from 'react-router-dom'
import { Mail, Github, Linkedin, ArrowUp } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="no-print bg-rio-red text-sea-salt">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="flex flex-col items-center justify-between gap-7 border-b border-lotus/20 pb-8 text-center md:flex-row md:items-center md:text-left">
          <div>
            <Link
              to="/"
              className="font-logo text-2xl tracking-wide text-sea-salt-light sm:text-3xl"
            >
              {PROFILE.brand}
            </Link>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-lotus/90 sm:text-sm">
              Thoughtful project management, warm visual craft, and dependable web systems.
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm font-medium"
          >
            <Link to="/" className="text-lotus transition-colors hover:text-white">
              Home
            </Link>
            <Link to="/about" className="text-lotus transition-colors hover:text-white">
              About
            </Link>
            <Link to="/ojt" className="text-lotus transition-colors hover:text-white">
              OJT Journey
            </Link>
            <Link to="/projects" className="text-lotus transition-colors hover:text-white">
              Projects
            </Link>
            <Link to="/contact" className="text-lotus transition-colors hover:text-white">
              Contact
            </Link>
            <Link to="/cv" className="text-lotus transition-colors hover:text-white">
              View CV
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Velen"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-lotus/30 text-sea-salt transition-colors hover:bg-sea-salt hover:text-rio-red"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/ellenev25"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-lotus/30 text-sea-salt transition-colors hover:bg-sea-salt hover:text-rio-red"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-lotus/30 text-sea-salt transition-colors hover:bg-sea-salt hover:text-rio-red"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-1 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-sea-salt text-rio-red transition-transform hover:-translate-y-0.5 hover:bg-white"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center text-xs text-lotus/80 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} {PROFILE.firstName} ({PROFILE.brand}). All rights reserved.</p>
          <p>Crafted with React, Tailwind CSS &amp; Motion.</p>
        </div>
      </div>
    </footer>
  )
}
