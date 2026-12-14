import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  ArrowRight,
  Award,
  Briefcase,
  ExternalLink,
  FileText,
  FolderKanban,
  GraduationCap,
  Palette,
  ShieldCheck,
  Users,
} from 'lucide-react'
import {
  ABOUT_GALLERY_SLOTS,
  CV_CERTIFICATES,
  PROFILE,
} from '../data/portfolioData'
import { PillBadge } from '../components/PillBadge'
import { ToolkitSection } from '../components/ToolkitSection'

const SLOT_ICONS = [FolderKanban, ShieldCheck, Palette, FileText]

const ORGANIZATIONS = [
  {
    name: 'Valenzuela Information Technology Society (VITS)',
    role: 'Member',
    period: '2023 – Present',
    detail: 'Participated in IT seminars, workshops, and student-led technical initiatives.',
  },
  {
    name: 'El Voluntario',
    role: 'Researcher',
    period: '2023 – 2024',
    detail: 'Conducted research, data gathering, and fact verification for publication materials.',
  },
]

export function AboutPage() {
  return (
    <div className="bg-sea-salt pb-16 sm:pb-20">
      {/* SECTION 1: GET TO KNOW ME MORE CARD */}
      <section
        aria-labelledby="about-me-heading"
        className="mx-auto flex max-w-5xl items-center justify-center px-4 pt-28 pb-10 sm:px-6 sm:pt-34 sm:pb-14 lg:min-h-[90svh] lg:pt-36 lg:pb-16"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="w-full rounded-[24px] border border-rio-red/40 bg-sea-salt p-5 shadow-[0_10px_34px_rgba(138,34,50,0.06)] sm:rounded-[28px] sm:p-8 md:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <PillBadge>About me!</PillBadge>

              <h1
                id="about-me-heading"
                className="text-fluid-h2 mt-4 font-sans font-medium text-ink sm:mt-5"
              >
                Get to know{' '}
                <span className="font-serif font-bold text-rio-red">ME</span>
                <br />
                more
              </h1>

              <div className="mt-3.5 h-1.5 w-20 rounded-full bg-rio-red sm:mt-4 sm:w-24" />

              <p className="text-fluid-body mt-5 text-ink-muted sm:mt-6">
                {PROFILE.aboutBio}
              </p>

              <p className="text-fluid-small mt-4 text-ink-muted">
                I enjoy turning complex ideas into structured, reliable web systems — combining
                clear project management, user-centered UI/UX design, and thorough quality
                assurance.
              </p>
            </div>

            {/* Right 2x2 Visual Photo & Icon Grid */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6">
              {ABOUT_GALLERY_SLOTS.map((slot, idx) => {
                const Icon = SLOT_ICONS[idx % SLOT_ICONS.length]
                return (
                  <motion.div
                    key={slot.id}
                    whileHover={{ y: -4, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="group relative flex aspect-square flex-col justify-between overflow-hidden rounded-2xl border border-rio-red/25 bg-[#2a181c] p-3 shadow-sm transition-shadow duration-300 hover:border-rio-red/60 hover:shadow-md sm:p-4"
                  >
                    <img
                      src={slot.imageUrl}
                      alt={slot.label}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#241014]/92 via-[#241014]/45 to-black/15 transition-opacity duration-300 group-hover:from-[#5e1422]/90" />

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-sea-salt/92 text-rio-red shadow-xs backdrop-blur-xs sm:h-9 sm:w-9">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="rounded-full bg-ink/55 px-2 py-0.5 text-[10px] font-bold tracking-wider text-lotus backdrop-blur-xs">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="relative z-10">
                      <p className="text-xs leading-tight font-bold text-white drop-shadow-xs sm:text-sm">
                        {slot.label}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-lotus/95 sm:text-[11px]">
                        {slot.caption}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 2: EDUCATION, CERTIFICATES & ORGANIZATIONS */}
      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-[24px] border border-rio-red/35 bg-sea-salt-light p-6 shadow-xs sm:rounded-[28px] sm:p-8 lg:col-span-7"
          >
            <div className="flex items-center gap-2 text-rio-red">
              <GraduationCap className="h-5 w-5" />
              <h2 className="font-serif text-xl font-bold sm:text-2xl">Education</h2>
            </div>

            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-rio-red/25 bg-sea-salt p-4 sm:p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-ink sm:text-base">
                    {PROFILE.education.degree}
                  </h3>
                  <span className="text-xs font-bold text-rio-red">
                    {PROFILE.education.year}
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-semibold text-rio-red">
                  {PROFILE.education.school}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  {PROFILE.education.focus}
                </p>
              </div>

              <div className="rounded-2xl border border-rio-red/18 bg-sea-salt/75 p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-ink">
                    {PROFILE.education.seniorHigh.strand}
                  </h3>
                  <span className="text-xs font-bold text-rio-red">
                    {PROFILE.education.seniorHigh.year}
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-ink-muted">
                  {PROFILE.education.seniorHigh.school}
                </p>
              </div>
            </div>

            {/* Organizations */}
            <div className="mt-6 border-t border-rio-red/15 pt-5">
              <div className="flex items-center gap-2 text-rio-red">
                <Users className="h-4 w-4" />
                <h3 className="font-serif text-lg font-bold">Organizations</h3>
              </div>
              <div className="mt-3 space-y-3">
                {ORGANIZATIONS.map((org) => (
                  <div key={org.name} className="rounded-xl bg-sea-salt/80 p-3.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-xs font-bold text-ink sm:text-sm">{org.name}</p>
                      <span className="text-[11px] font-bold text-rio-red">{org.period}</span>
                    </div>
                    <p className="text-[11px] font-semibold text-rio-red/85">{org.role}</p>
                    <p className="mt-1 text-xs text-ink-muted">{org.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Certificates Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="flex flex-col justify-between rounded-[24px] border border-rio-red/35 bg-lotus/50 p-6 shadow-xs sm:rounded-[28px] sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-2 text-rio-red">
                <Award className="h-5 w-5" />
                <h2 className="font-serif text-xl font-bold sm:text-2xl">Certificates</h2>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                Verified technical foundations completed alongside BSIT coursework.
              </p>

              <ul className="mt-5 space-y-2.5">
                {CV_CERTIFICATES.map((cert) => (
                  <li key={cert.credlyUrl}>
                    <a
                      href={cert.credlyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-rio-red/20 bg-sea-salt px-4 py-3 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-rio-red/50 hover:bg-sea-salt-light hover:shadow-sm"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-rio-red" />
                        <div className="min-w-0">
                          <p className="text-xs leading-snug font-bold text-ink transition-colors group-hover:text-rio-red">
                            {cert.title}
                          </p>
                          <p className="mt-0.5 text-[10px] font-medium text-ink-muted">
                            {cert.issuer} · {cert.year}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-lotus/70 px-2.5 py-1 text-[10px] font-bold text-rio-red transition-colors group-hover:bg-rio-red group-hover:text-sea-salt">
                        <span>Credly</span>
                        <ExternalLink className="h-3 w-3" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-2xl border border-rio-red/25 bg-sea-salt-light p-4">
              <p className="text-[11px] font-bold tracking-wider text-rio-red uppercase">
                Want to see my OJT experience?
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                Browse all 15 weeks of my internship at Golden Suntec Solutions.
              </p>
              <Link
                to="/ojt"
                className="group mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-rio-red hover:text-rio-red-dark"
              >
                <span>Open OJT Journey</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3: TOOLKIT */}
      <ToolkitSection />

      {/* SECTION 4: QUICK CTA STRIP */}
      <section className="mx-auto max-w-5xl px-4 pt-4 pb-6 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-5 rounded-[24px] border border-rio-red/40 bg-lotus p-6 text-center sm:flex-row sm:rounded-[28px] sm:p-9 sm:text-left">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start sm:gap-4">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rio-red text-sea-salt">
              <Briefcase className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-serif text-xl font-bold text-ink sm:text-2xl">
                Explore my OJT &amp; Projects
              </h2>
              <p className="text-fluid-small mt-1 text-ink-muted">
                See my 15-week internship journey or download my complete CV.
              </p>
            </div>
          </div>

          <div className="flex w-full flex-wrap justify-center gap-3 sm:w-auto sm:justify-end">
            <Link
              to="/ojt"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-rio-red px-5 py-2.5 text-xs font-bold text-sea-salt transition-colors hover:bg-rio-red-dark sm:text-sm"
            >
              <span>OJT Journey</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/cv"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-rio-red/45 bg-sea-salt px-5 py-2.5 text-xs font-bold text-rio-red transition-colors hover:bg-white sm:text-sm"
            >
              <FileText className="h-4 w-4" />
              <span>View CV</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
