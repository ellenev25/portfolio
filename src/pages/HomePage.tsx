import { useEffect, useMemo, useState } from 'react'
import type { MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { ArrowRight, ArrowUpRight, FolderKanban, ShieldCheck, Palette, FileText } from 'lucide-react'
import {
  ABOUT_GALLERY_SLOTS,
  PROFILE,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData'
import { PillBadge } from '../components/PillBadge'
import { ToolkitSection } from '../components/ToolkitSection'
import { ContactSection } from '../components/ContactSection'
import { ProjectModal } from '../components/ProjectModal'

const CATEGORIES: ProjectCategory[] = ['All', 'Graphic Arts', 'Web Systems']

const SLOT_ICONS = [FolderKanban, ShieldCheck, Palette, FileText]

function TypingRoles({ roles }: { roles: string[] }) {
  const [roleIdx, setRoleIdx] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIdx] ?? ''
    let timer: ReturnType<typeof setTimeout>

    if (!isDeleting && charCount < currentRole.length) {
      timer = setTimeout(() => setCharCount((c) => c + 1), 75)
    } else if (!isDeleting && charCount === currentRole.length) {
      timer = setTimeout(() => setIsDeleting(true), 1600)
    } else if (isDeleting && charCount > 0) {
      timer = setTimeout(() => setCharCount((c) => c - 1), 42)
    } else {
      timer = setTimeout(() => {
        setIsDeleting(false)
        setRoleIdx((i) => (i + 1) % roles.length)
      }, 240)
    }

    return () => clearTimeout(timer)
  }, [charCount, isDeleting, roleIdx, roles])

  const visibleRole = (roles[roleIdx] ?? '').slice(0, charCount)

  return (
    <p
      aria-live="polite"
      className="text-fluid-role mt-1.5 inline-flex min-h-[1.45em] items-center font-serif font-bold text-ink/85 sm:mt-2"
    >
      <span>{visibleRole}</span>
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.75, repeat: Infinity, ease: 'linear' }}
        className="ml-1 inline-block h-[0.88em] w-[2.5px] rounded-full bg-rio-red"
      />
    </p>
  )
}

export function HomePage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All')
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [showAnimatedPortrait, setShowAnimatedPortrait] = useState(false)

  // Subtle 3D tilt motion values for the interactive portrait
  const rawTiltX = useMotionValue(0)
  const rawTiltY = useMotionValue(0)
  const tiltX = useSpring(rawTiltX, { stiffness: 180, damping: 22 })
  const tiltY = useSpring(rawTiltY, { stiffness: 180, damping: 22 })

  const handlePortraitMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const normX = (e.clientX - rect.left) / rect.width - 0.5
    const normY = (e.clientY - rect.top) / rect.height - 0.5
    rawTiltY.set(normX * 10)
    rawTiltX.set(-normY * 10)
  }

  const handlePortraitMouseLeave = () => {
    setShowAnimatedPortrait(false)
    rawTiltX.set(0)
    rawTiltY.set(0)
  }

  const displayedProjects = useMemo(() => {
    const filtered =
      activeCategory === 'All'
        ? PROJECTS.filter((p) => p.featured)
        : PROJECTS.filter((p) => p.category === activeCategory)
    return filtered.slice(0, 4)
  }, [activeCategory])

  // Checkerboard color assignment matching Image 3: Lotus, Rio Red / Rio Red, Lotus
  const getCheckerboardStyle = (index: number) => {
    const isRioRed = index === 1 || index === 2
    return isRioRed
      ? 'bg-rio-red text-sea-salt border-rio-red-dark/30'
      : 'bg-lotus text-rio-red border-rio-red/25'
  }

  return (
    <div className="bg-sea-salt">
      {/* HERO SECTION (Image 2 top) — Centered across mobile, tablet & desktop */}
      <section className="mx-auto flex min-h-[100svh] max-w-5xl items-center px-4 pt-26 pb-12 sm:px-6 sm:pt-34 sm:pb-14 lg:pt-36 lg:pb-16">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left"
          >
            <PillBadge>Welcome to my space!</PillBadge>

            <h1 className="mt-4 font-sans text-[clamp(1.75rem,4.3vw,3.05rem)] leading-[1.15] font-medium tracking-tight text-ink sm:mt-5">
              Hi, I am{' '}
              <span className="font-bold whitespace-nowrap text-rio-red">
                {PROFILE.fullName}
              </span>
            </h1>

            <TypingRoles roles={PROFILE.roles} />

            <p className="text-fluid-body mt-4 max-w-lg text-ink-muted sm:mt-5">
              {PROFILE.shortBio}
            </p>

            <div className="mt-7 flex w-full flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-4 lg:justify-start">
              <Link
                to="/projects"
                className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-rio-red px-5 py-2.5 text-xs font-bold text-sea-salt shadow-[0_8px_20px_rgba(138,34,50,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-rio-red-dark hover:shadow-[0_12px_24px_rgba(138,34,50,0.28)] sm:px-6 sm:py-3 sm:text-sm"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <a
                href="#contact-section"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-rio-red px-5 py-2.5 text-xs font-bold text-sea-salt shadow-[0_8px_20px_rgba(138,34,50,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-rio-red-dark hover:shadow-[0_12px_24px_rgba(138,34,50,0.28)] sm:px-6 sm:py-3 sm:text-sm"
              >
                Lets Collaborate!
              </a>
            </div>
          </motion.div>

          {/* Right Hero Tilted Double-Frame Portrait — Subtle interactive float + 3D tilt */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ perspective: 950 }}
            className="flex justify-center py-2 lg:col-span-5 lg:justify-end"
          >
            <motion.div
              animate={{ y: showAnimatedPortrait ? -4 : [0, -6, 0] }}
              transition={
                showAnimatedPortrait
                  ? { duration: 0.35, ease: 'easeOut' }
                  : { duration: 5.2, repeat: Infinity, ease: 'easeInOut' }
              }
              style={{
                rotateX: tiltX,
                rotateY: tiltY,
                transformStyle: 'preserve-3d',
              }}
              onMouseEnter={() => setShowAnimatedPortrait(true)}
              onMouseMove={handlePortraitMouseMove}
              onMouseLeave={handlePortraitMouseLeave}
              onClick={() => setShowAnimatedPortrait((prev) => !prev)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setShowAnimatedPortrait((prev) => !prev)
                }
              }}
              aria-label="Hover or tap to switch between Velen's portrait and animated version"
              className="group relative aspect-[3/3.85] w-[min(72vw,264px)] cursor-pointer sm:w-[290px] lg:w-[310px]"
            >
              {/* Back tilted frame with second subtle portrait layer */}
              <motion.div
                animate={{
                  rotate: showAnimatedPortrait ? -2.5 : -6.5,
                  x: showAnimatedPortrait ? 4 : 0,
                  scale: showAnimatedPortrait ? 1.025 : 1,
                }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="absolute inset-0 overflow-hidden rounded-[24px] border border-rio-red/55 bg-lotus/30 shadow-sm sm:rounded-[28px]"
              >
                <img
                  src={PROFILE.portraitUrl}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover object-top opacity-45"
                />
                <div className="absolute inset-0 bg-lotus/35" />
              </motion.div>

              {/* Front upright portrait frame */}
              <motion.div
                animate={{
                  boxShadow: showAnimatedPortrait
                    ? '0 22px 46px rgba(138, 34, 50, 0.22)'
                    : '0 14px 38px rgba(138, 34, 50, 0.14)',
                }}
                transition={{ duration: 0.35 }}
                className="relative z-10 h-full w-full overflow-hidden rounded-[22px] border-2 border-rio-red/70 bg-sea-salt sm:rounded-[26px]"
              >
                {/* Base Real Photo (meee.jpg) */}
                <motion.img
                  src={PROFILE.portraitUrl}
                  alt={`${PROFILE.fullName} portrait`}
                  animate={{
                    opacity: showAnimatedPortrait ? 0 : 1,
                    scale: showAnimatedPortrait ? 1.04 : 1,
                  }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />

                {/* Hover Animated Version with Sea Salt #f1e6de backdrop */}
                <motion.img
                  src={PROFILE.animatedPortraitUrl}
                  alt={`${PROFILE.fullName} animated portrait`}
                  animate={{
                    opacity: showAnimatedPortrait ? 1 : 0,
                    scale: showAnimatedPortrait ? 1.01 : 0.96,
                  }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full bg-sea-salt object-cover object-top"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT ME PREVIEW CARD (Image 2 bottom) — Centered on desktop, balanced rhythm on mobile */}
      <section
        aria-labelledby="about-preview-heading"
        className="mx-auto flex max-w-5xl items-center justify-center px-4 py-10 sm:px-6 sm:py-16 lg:min-h-[88svh] lg:py-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full rounded-[24px] border border-rio-red/40 bg-sea-salt p-5 shadow-[0_10px_34px_rgba(138,34,50,0.06)] sm:rounded-[28px] sm:p-8 md:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <PillBadge>About me!</PillBadge>

              <h2
                id="about-preview-heading"
                className="text-fluid-h2 mt-4 font-sans font-medium text-ink sm:mt-5"
              >
                Get to know{' '}
                <span className="font-serif font-bold text-rio-red">ME</span>
                <br />
                more
              </h2>

              <div className="mt-3.5 h-1.5 w-20 rounded-full bg-rio-red sm:mt-4 sm:w-24" />

              <p className="text-fluid-body mt-5 text-ink-muted sm:mt-6">
                {PROFILE.aboutBio}
              </p>

              <Link
                to="/about"
                className="group mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-rio-red transition-colors hover:text-rio-red-dark sm:mt-6"
              >
                <span>Read my full story</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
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

      {/* MY TOOLKIT! SECTION (Image 3 top) */}
      <ToolkitSection />

      {/* SELECTED PROJECTS SECTION (Image 3 bottom) */}
      <section aria-labelledby="selected-projects-heading" className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-6">
          <div>
            <PillBadge>My Curated Works</PillBadge>
            <h2
              id="selected-projects-heading"
              className="text-fluid-h1 mt-3.5 font-serif font-bold tracking-tight text-ink sm:mt-4"
            >
              Selected Projects
            </h2>
          </div>

          {/* Filter Pills: All | Graphic Arts | Web Systems */}
          <div
            className="flex flex-wrap items-center gap-2 sm:gap-2.5"
            role="tablist"
            aria-label="Project categories"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-200 sm:px-5 sm:py-2 sm:text-sm ${
                    isActive
                      ? 'bg-rio-red text-sea-salt shadow-[0_6px_16px_rgba(138,34,50,0.28)] ring-2 ring-rio-red ring-offset-2 ring-offset-sea-salt'
                      : 'bg-rio-red/80 text-sea-salt/95 hover:bg-rio-red'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 items-start gap-8 sm:mt-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative / Dynamic Spotlight Column */}
          <div className="space-y-5 lg:col-span-6 lg:space-y-6">
            <AnimatePresence mode="wait">
              {hoveredProject ? (
                <motion.div
                  key={hoveredProject.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-2xl border border-rio-red/25 bg-sea-salt-light/85 p-5 shadow-xs sm:p-6"
                >
                  <span className="text-xs font-bold tracking-wider text-rio-red uppercase">
                    {hoveredProject.category} · {hoveredProject.year}
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-bold text-ink sm:text-2xl">
                    {hoveredProject.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-rio-red">
                    {hoveredProject.role}
                  </p>
                  <p className="text-fluid-small mt-3.5 text-ink-muted">
                    {hoveredProject.fullDescription}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {hoveredProject.tools.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-lotus/70 px-3 py-0.5 text-[11px] font-semibold text-rio-red"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="default-summary"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="text-fluid-body space-y-4 text-ink-muted sm:space-y-5"
                >
                  <p>
                    Across academic capstones and personal explorations, I build structured web
                    systems and visual experiences that bridge clear project management with
                    thoughtful interface design. Every deliverable starts with user workflows,
                    clean milestones, and testable quality standards.
                  </p>
                  <p>
                    From PioQuest! for Museo ni Dr. Pio Valenzuela, VISITOR_AI forecasting, and
                    Valenzuela&apos;s ARTA Survey platform to StudyBuddy, BrainBoost, mobile UI/UX
                    prototypes, and graphic arts — hover or click any project card to inspect its
                    screenshots, role, and toolkit.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 rounded-full border border-rio-red/45 bg-lotus/45 px-5 py-2.5 text-xs font-bold text-rio-red transition-colors hover:bg-rio-red hover:text-sea-salt sm:text-sm"
            >
              <span>Explore full projects archive</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Right 2x2 Checkerboard Grid with Real Project Previews */}
          <motion.div layout className="grid grid-cols-1 gap-3.5 min-[420px]:grid-cols-2 lg:col-span-6">
            <AnimatePresence mode="popLayout">
              {displayedProjects.map((project, index) => {
                const isRioRedTile = index === 1 || index === 2
                return (
                  <motion.button
                    key={project.id}
                    layout
                    type="button"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -4 }}
                    onMouseEnter={() => setHoveredProject(project)}
                    onMouseLeave={() => setHoveredProject(null)}
                    onClick={() => setSelectedProject(project)}
                    className={`group flex aspect-[4/3.6] cursor-pointer flex-col justify-between overflow-hidden rounded-xl border p-3 text-left shadow-xs transition-shadow hover:shadow-lg min-[420px]:aspect-square sm:p-3.5 ${getCheckerboardStyle(
                      index,
                    )}`}
                  >
                    {/* Mini screenshot preview inside the checkerboard card */}
                    <div className="relative h-[60%] w-full overflow-hidden rounded-lg border border-black/10 bg-sea-salt/20">
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span
                        className={`absolute top-1.5 right-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full shadow-xs ${
                          isRioRedTile
                            ? 'bg-rio-red/90 text-sea-salt'
                            : 'bg-sea-salt/90 text-rio-red'
                        }`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <div className="pt-2">
                      <h3 className="line-clamp-1 font-serif text-sm leading-snug font-bold sm:text-base">
                        {project.title}
                      </h3>
                      <p
                        className={`mt-0.5 line-clamp-1 text-[10px] leading-snug sm:text-[11px] ${
                          isRioRedTile ? 'text-lotus' : 'text-ink-muted'
                        }`}
                      >
                        {project.role}
                      </p>
                    </div>
                  </motion.button>
                )
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CONTACT SECTION (Image 4) */}
      <ContactSection />

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}
