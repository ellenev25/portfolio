import { Link } from 'react-router-dom'
import { Mail, Github, Linkedin, ArrowUp } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="no-print bg-rio-red text-sea-salt">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-lotus/20 pb-8 md:flex-row md:items-center">
          <div>
            <Link
              to="/"
              className="font-logo text-3xl tracking-wide text-sea-salt-light"
            >
              {PROFILE.brand}
            </Link>
            <p className="mt-2 max-w-sm text-sm text-lotus/90">
              Thoughtful project management, warm visual craft, and dependable web systems.
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-6 text-sm font-medium">
            <Link to="/" className="text-lotus transition-colors hover:text-white">
              Home
            </Link>
            <Link to="/about" className="text-lotus transition-colors hover:text-white">
              About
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
              href="https://github.com"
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

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-xs text-lotus/80 sm:flex-row">
          <p>© {new Date().getFullYear()} {PROFILE.firstName} ({PROFILE.brand}). All rights reserved.</p>
          <p>Crafted with React, Tailwind CSS & Motion.</p>
        </div>
      </div>
    </footer>
  )
}
