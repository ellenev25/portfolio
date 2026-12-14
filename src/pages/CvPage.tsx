import { motion } from 'motion/react'
import {
  Download,
  ExternalLink,
  Mail,
  MapPin,
  GraduationCap,
  Briefcase,
  Wrench,
  Award,
  BookOpen,
} from 'lucide-react'
import {
  CV_CERTIFICATES,
  CV_SEMINARS,
  EXPERIENCE_TIMELINE,
  PROFILE,
  PROJECTS,
  TOOLKIT_BANDS,
} from '../data/portfolioData'
import { PillBadge } from '../components/PillBadge'
import { ToolIcon } from '../components/ToolIcons'

export function CvPage() {
  return (
    <div className="bg-sea-salt pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-42">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Top Action Row — Direct Real CV PDF Download */}
        <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-6 sm:gap-4">
          <PillBadge>Curriculum Vitae</PillBadge>
          <a
            href={PROFILE.cvPdfUrl}
            download="Velen-V-Adrias-CV.pdf"
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-rio-red px-5 py-2 text-xs font-bold text-sea-salt shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-rio-red-dark hover:shadow-md sm:px-6 sm:py-2.5 sm:text-sm"
          >
            <Download className="h-4 w-4" />
            <span>Save as PDF</span>
          </a>
        </div>

        {/* Portfolio CV Sheet */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-[24px] border border-rio-red/40 bg-sea-salt-light shadow-[0_12px_36px_rgba(138,34,50,0.08)] sm:rounded-[28px]"
        >
          {/* CV Header Banner */}
          <div className="bg-rio-red px-5 py-7 text-sea-salt sm:px-8 sm:py-9 lg:px-10 lg:py-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-logo text-lg text-lotus sm:text-xl">{PROFILE.brand}</p>
                <h1 className="text-fluid-h2 mt-1 font-sans font-bold tracking-tight text-white">
                  {PROFILE.fullName}
                </h1>
                <p className="mt-1 font-serif text-base font-semibold italic text-lotus sm:text-xl">
                  {PROFILE.role} · BSIT Student
                </p>
              </div>
              <div className="space-y-1.5 text-xs text-sea-salt/90 sm:text-right">
                <p className="inline-flex items-center gap-1.5 break-all sm:justify-end">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-lotus" />
                  <span>{PROFILE.email}</span>
                </p>
                <p className="flex items-center gap-1.5 sm:justify-end">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-lotus" />
                  <span>{PROFILE.location}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-7 p-5 sm:space-y-8 sm:p-8 lg:p-10">
            {/* Summary */}
            <section>
              <h2 className="font-serif text-lg font-bold text-rio-red sm:text-xl">
                Profile Summary
              </h2>
              <p className="text-fluid-body mt-2 text-ink-muted">
                {PROFILE.aboutBio}
              </p>
            </section>

            {/* Education */}
            <section className="border-t border-rio-red/20 pt-6">
              <div className="flex items-center gap-2 text-rio-red">
                <GraduationCap className="h-5 w-5" />
                <h2 className="font-serif text-lg font-bold sm:text-xl">Education</h2>
              </div>
              <div className="mt-3 space-y-3">
                <div className="rounded-2xl border border-rio-red/20 bg-sea-salt p-4 sm:p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-sans text-sm font-bold text-ink sm:text-base">
                        {PROFILE.education.degree}
                      </h3>
                      <p className="text-xs font-semibold text-rio-red">
                        {PROFILE.education.school}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-rio-red">
                      {PROFILE.education.year}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-ink-muted">{PROFILE.education.focus}</p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Relevant Coursework: {PROFILE.education.coursework}
                  </p>
                </div>

                <div className="rounded-2xl border border-rio-red/15 bg-sea-salt/70 px-4 py-3.5 sm:px-5 sm:py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-sans text-sm font-bold text-ink">
                        {PROFILE.education.seniorHigh.strand}
                      </h3>
                      <p className="text-xs font-medium text-ink-muted">
                        {PROFILE.education.seniorHigh.school}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-rio-red">
                      {PROFILE.education.seniorHigh.year}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Experience & Organizations */}
            <section className="border-t border-rio-red/20 pt-6">
              <div className="flex items-center gap-2 text-rio-red">
                <Briefcase className="h-5 w-5" />
                <h2 className="font-serif text-lg font-bold sm:text-xl">
                  Internship, Leadership &amp; Organizations
                </h2>
              </div>
              <div className="mt-4 space-y-5">
                {EXPERIENCE_TIMELINE.map((item) => (
                  <div key={item.title}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-bold text-ink sm:text-base">
                        {item.title}
                      </h3>
                      <span className="text-xs font-bold text-rio-red">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-ink-muted">
                      {item.organization}
                    </p>
                    <p className="text-fluid-small mt-1.5 text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Key Projects */}
            <section className="border-t border-rio-red/20 pt-6">
              <h2 className="font-serif text-lg font-bold text-rio-red sm:text-xl">
                Key Projects
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                {PROJECTS.slice(0, 6).map((project) => (
                  <div
                    key={project.id}
                    className="rounded-2xl border border-rio-red/20 bg-sea-salt p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-ink">{project.title}</h3>
                      <span className="shrink-0 text-[11px] font-bold text-rio-red">
                        {project.year}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] font-semibold text-rio-red">
                      {project.role}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                      {project.shortDescription}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Certificates & Seminars */}
            <section className="border-t border-rio-red/20 pt-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2 text-rio-red">
                    <Award className="h-5 w-5" />
                    <h2 className="font-serif text-lg font-bold sm:text-xl">Certificates</h2>
                  </div>
                  <ul className="mt-3 space-y-2 rounded-2xl border border-rio-red/20 bg-sea-salt p-4 text-xs font-medium text-ink">
                    {CV_CERTIFICATES.map((cert) => (
                      <li key={cert.credlyUrl}>
                        <a
                          href={cert.credlyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="group flex items-center justify-between gap-2 rounded-xl px-2 py-1.5 transition-colors hover:bg-lotus/40"
                        >
                          <span className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-rio-red" />
                            <span className="font-semibold text-ink group-hover:text-rio-red">
                              {cert.title}
                            </span>
                          </span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-rio-red/75 group-hover:text-rio-red" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-rio-red">
                    <BookOpen className="h-5 w-5" />
                    <h2 className="font-serif text-lg font-bold sm:text-xl">Seminars</h2>
                  </div>
                  <div className="mt-3 space-y-2.5 rounded-2xl border border-rio-red/20 bg-sea-salt p-4">
                    {CV_SEMINARS.map((group) => (
                      <div key={group.category}>
                        <p className="text-[11px] font-bold text-rio-red uppercase">
                          {group.category}
                        </p>
                        <ul className="mt-1 space-y-0.5 text-xs text-ink-muted">
                          {group.items.map((seminar) => (
                            <li key={seminar}>• {seminar}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Skills & Toolkit */}
            <section className="border-t border-rio-red/20 pt-6">
              <div className="flex items-center gap-2 text-rio-red">
                <Wrench className="h-5 w-5" />
                <h2 className="font-serif text-lg font-bold sm:text-xl">Toolkit &amp; Skills</h2>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                {TOOLKIT_BANDS.map((band) => (
                  <div
                    key={band.id}
                    className="rounded-2xl border border-rio-red/20 bg-lotus/35 p-4"
                  >
                    <h3 className="text-xs font-bold tracking-wider text-rio-red uppercase">
                      {band.title}
                    </h3>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {band.items.map((tool) => (
                        <span
                          key={tool.name}
                          className="inline-flex items-center gap-1.5 rounded-full bg-sea-salt px-2.5 py-1 text-[11px] font-semibold text-ink"
                        >
                          <ToolIcon name={tool.name} className="h-3.5 w-3.5" />
                          <span>{tool.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </motion.article>
      </div>
    </div>
  )
}
