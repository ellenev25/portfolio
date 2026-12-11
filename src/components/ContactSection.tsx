import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'motion/react'
import { Mail, MapPin, Sparkles, CheckCircle2, Send, Github, Linkedin } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { PillBadge } from './PillBadge'

export function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    setSubmitted(true)
  }

  const handleReset = () => {
    setName('')
    setEmail('')
    setMessage('')
    setSubmitted(false)
  }

  return (
    <section
      id="contact-section"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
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

          {/* Rounded Lotus info box matching Image 4 bottom-left */}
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

            <div className="mt-5 flex flex-wrap gap-2.5 border-t border-rio-red/20 pt-4 sm:mt-6">
              <a
                href="https://github.com/ellenev25"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-sea-salt px-3.5 py-1.5 text-xs font-semibold text-rio-red transition-colors hover:bg-rio-red hover:text-sea-salt"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-sea-salt px-3.5 py-1.5 text-xs font-semibold text-rio-red transition-colors hover:bg-rio-red hover:text-sea-salt"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column — Lotus Form Card matching Image 4 */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-6"
        >
          <div className="flex h-full flex-col justify-center rounded-[24px] border border-rio-red/45 bg-lotus p-5 shadow-[0_10px_30px_rgba(138,34,50,0.08)] sm:rounded-[28px] sm:p-8 lg:p-9">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center py-8 text-center sm:py-10"
              >
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-rio-red text-sea-salt shadow-md">
                  <CheckCircle2 className="h-7 w-7" />
                </span>
                <h3 className="mt-5 font-serif text-2xl font-bold text-ink">
                  Message Received!
                </h3>
                <p className="text-fluid-small mt-2 max-w-xs text-ink-muted">
                  Thanks for reaching out, <span className="font-semibold text-rio-red">{name}</span>! I&apos;ll get back to you at <span className="font-medium text-ink">{email}</span> soon.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 cursor-pointer rounded-full bg-rio-red px-6 py-2.5 text-xs font-bold text-sea-salt transition-colors hover:bg-rio-red-dark"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-bold tracking-wide text-rio-red"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full rounded-2xl border border-rio-red/35 bg-sea-salt px-4 py-3 text-sm text-ink placeholder:text-ink-muted/45 transition-all focus:border-rio-red focus:bg-sea-salt-light focus:ring-2 focus:ring-rio-red/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-bold tracking-wide text-rio-red"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@example.com"
                    className="w-full rounded-2xl border border-rio-red/35 bg-sea-salt px-4 py-3 text-sm text-ink placeholder:text-ink-muted/45 transition-all focus:border-rio-red focus:bg-sea-salt-light focus:ring-2 focus:ring-rio-red/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-bold tracking-wide text-rio-red"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project, idea, or collaboration..."
                    className="w-full resize-none rounded-2xl border border-rio-red/35 bg-sea-salt px-4 py-3 text-sm text-ink placeholder:text-ink-muted/45 transition-all focus:border-rio-red focus:bg-sea-salt-light focus:ring-2 focus:ring-rio-red/20 focus:outline-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-rio-red py-3.5 text-sm font-bold text-sea-salt shadow-md transition-colors hover:bg-rio-red-dark"
                >
                  <span>Send Message</span>
                  <Send className="h-4 w-4" />
                </motion.button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
