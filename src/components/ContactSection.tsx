import { useState } from 'react'
import { motion } from 'motion/react'
import {
  Mail,
  MapPin,
  Sparkles,
  Phone,
  Linkedin,
  Github,
  Facebook,
  ArrowUpRight,
  Check,
  Copy,
} from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { PillBadge } from './PillBadge'

export function ContactSection() {
  const [copiedPhone, setCopiedPhone] = useState(false)

  const handleCopyPhone = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    navigator.clipboard?.writeText(PROFILE.phone)
    setCopiedPhone(true)
    setTimeout(() => setCopiedPhone(false), 1800)
  }

  return (
    <section
      id="contact-section"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between lg:col-span-6"
        >
          <div className="text-center lg:text-left">
            <PillBadge>Contact me!</PillBadge>

            <h2
              id="contact-heading"
              className="text-fluid-h1 mt-4 font-sans font-extrabold tracking-tight text-ink"
            >
              Lets Connect
            </h2>
            <p className="text-fluid-h1 mt-0.5 font-serif font-bold italic text-rio-red">
              Get in touch.
            </p>

            <p className="text-fluid-body mx-auto mt-4 max-w-md text-ink-muted lg:mx-0">
              {PROFILE.contactPrompt}
            </p>
          </div>

          {/* Rounded Lotus info box (Email, Location, Status only) */}
          <div className="mt-7 rounded-[24px] border border-rio-red/45 bg-lotus p-5 shadow-[0_8px_24px_rgba(138,34,50,0.06)] sm:mt-8 sm:rounded-[26px] sm:p-7">
            <div className="space-y-4">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sea-salt text-rio-red shadow-xs">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold tracking-wider text-rio-red uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm font-semibold text-ink hover:text-rio-red"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sea-salt text-rio-red shadow-xs">
                  <MapPin className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold tracking-wider text-rio-red uppercase">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-ink">{PROFILE.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sea-salt text-rio-red shadow-xs">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold tracking-wider text-rio-red uppercase">
                    Status
                  </p>
                  <p className="text-sm font-semibold text-ink">{PROFILE.availability}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column — 4 Interactive Contact Cards (2x2 Grid) */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:col-span-6"
        >
          {/* Box 1: Facebook */}
          <motion.a
            href={PROFILE.facebookUrl}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="group flex min-h-[175px] flex-col justify-between rounded-[24px] border border-rio-red/40 bg-lotus p-6 shadow-[0_8px_24px_rgba(138,34,50,0.06)] transition-shadow hover:shadow-[0_14px_30px_rgba(138,34,50,0.14)] sm:min-h-[200px]"
          >
            <div className="flex items-start justify-between">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-rio-red text-sea-salt shadow-xs">
                <Facebook className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-5 w-5 text-rio-red/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-rio-red" />
            </div>

            <div className="mt-6">
              <p className="text-[11px] font-bold tracking-wider text-rio-red uppercase">
                Facebook
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold text-ink">
                {PROFILE.facebookHandle}
              </h3>
              <p className="mt-1 text-xs text-ink-muted">Message or connect on Facebook</p>
            </div>
          </motion.a>

          {/* Box 2: Phone Number */}
          <motion.a
            href={`tel:${PROFILE.phone.replace(/[^0-9+]/g, '')}`}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="group flex min-h-[175px] flex-col justify-between rounded-[24px] border border-rio-red-dark/30 bg-rio-red p-6 text-sea-salt shadow-[0_8px_24px_rgba(138,34,50,0.16)] transition-shadow hover:shadow-[0_14px_32px_rgba(138,34,50,0.26)] sm:min-h-[200px]"
          >
            <div className="flex items-start justify-between">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sea-salt text-rio-red shadow-xs">
                <Phone className="h-5 w-5" />
              </span>
              <button
                type="button"
                onClick={handleCopyPhone}
                aria-label="Copy phone number"
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-sea-salt/15 px-2.5 py-1 text-[10px] font-bold text-sea-salt transition-colors hover:bg-sea-salt hover:text-rio-red"
              >
                {copiedPhone ? (
                  <>
                    <Check className="h-3 w-3" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-6">
              <p className="text-[11px] font-bold tracking-wider text-lotus uppercase">
                Phone Number
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold text-white">
                {PROFILE.phone}
              </h3>
              <p className="mt-1 text-xs text-lotus/90">Call or text directly</p>
            </div>
          </motion.a>

          {/* Box 3: LinkedIn */}
          <motion.a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="group flex min-h-[175px] flex-col justify-between rounded-[24px] border border-rio-red-dark/30 bg-rio-red p-6 text-sea-salt shadow-[0_8px_24px_rgba(138,34,50,0.16)] transition-shadow hover:shadow-[0_14px_32px_rgba(138,34,50,0.26)] sm:min-h-[200px]"
          >
            <div className="flex items-start justify-between">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sea-salt text-rio-red shadow-xs">
                <Linkedin className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-5 w-5 text-lotus transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </div>

            <div className="mt-6">
              <p className="text-[11px] font-bold tracking-wider text-lotus uppercase">
                LinkedIn
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold text-white">
                {PROFILE.fullName}
              </h3>
              <p className="mt-1 text-xs text-lotus/90">Let&apos;s connect professionally</p>
            </div>
          </motion.a>

          {/* Box 4: GitHub */}
          <motion.a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="group flex min-h-[175px] flex-col justify-between rounded-[24px] border border-rio-red/40 bg-lotus p-6 shadow-[0_8px_24px_rgba(138,34,50,0.06)] transition-shadow hover:shadow-[0_14px_30px_rgba(138,34,50,0.14)] sm:min-h-[200px]"
          >
            <div className="flex items-start justify-between">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-rio-red text-sea-salt shadow-xs">
                <Github className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-5 w-5 text-rio-red/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-rio-red" />
            </div>

            <div className="mt-6">
              <p className="text-[11px] font-bold tracking-wider text-rio-red uppercase">
                GitHub
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold text-ink">
                {PROFILE.githubHandle}
              </h3>
              <p className="mt-1 text-xs text-ink-muted">Explore code &amp; repositories</p>
            </div>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
