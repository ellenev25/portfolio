import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Layers, Palette, ShieldCheck, Code2 } from 'lucide-react'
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

const SLOT_ICONS = [Layers, Palette, ShieldCheck, Code2]

export function HomePage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All')
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [showAnimatedPortrait, setShowAnimatedPortrait] = useState(false)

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
      {/* HERO SECTION (Image 2 top) — Vertically centered full viewport */}
      <section className="mx-auto flex min-h-screen max-w-5xl items-center px-6 pt-32 pb-12 sm:pt-36 sm:pb-16">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <PillBadge>Welcome to my space!</PillBadge>

            <h1 className="mt-5 font-sans text-4xl font-medium tracking-tight text-ink sm:text-5xl md:text-[3.35rem]">
              Hi, I am <span className="font-bold text-rio-red">{PROFILE.firstName}</span>
            </h1>

            <p className="mt-2 font-serif text-2xl font-bold text-ink/80 sm:text-[1.85rem]">
              {PROFILE.role}
            </p>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-muted sm:text-[15px]">
              {PROFILE.shortBio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-full bg-rio-red px-6 py-3 text-sm font-bold text-sea-salt shadow-[0_8px_20px_rgba(138,34,50,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-rio-red-dark hover:shadow-[0_12px_24px_rgba(138,34,50,0.28)]"
              >
                <span>View Portfolio</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <a
                href="#contact-section"
                className="inline-flex items-center justify-center rounded-full bg-rio-red px-6 py-3 text-sm font-bold text-sea-salt shadow-[0_8px_20px_rgba(138,34,50,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-rio-red-dark hover:shadow-[0_12px_24px_rgba(138,34,50,0.28)]"
              >
                Lets Collaborate!
              </a>
            </div>
          </motion.div>

          {/* Right Hero Tilted Double-Frame Portrait — Real photo + Animated hover reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:col-span-6 lg:justify-end"
          >
            <motion.div
              onMouseEnter={() => setShowAnimatedPortrait(true)}
              onMouseLeave={() => setShowAnimatedPortrait(false)}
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
              className="group relative h-[350px] w-[272px] cursor-pointer sm:h-[400px] sm:w-[310px]"
            >
              {/* Back tilted frame with second subtle portrait layer */}
              <motion.div
                animate={{
                  rotate: showAnimatedPortrait ? -3 : -6.5,
                  scale: showAnimatedPortrait ? 1.02 : 1,
                }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                className="absolute inset-0 overflow-hidden rounded-[28px] border border-rio-red/55 bg-lotus/30 shadow-sm"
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
              <div className="relative z-10 h-full w-full overflow-hidden rounded-[26px] border-2 border-rio-red/70 bg-white shadow-[0_14px_38px_rgba(138,34,50,0.14)]">
                {/* Base Real Photo (meee.jpg) */}
                <motion.img
                  src={PROFILE.portraitUrl}
                  alt={`${PROFILE.firstName} portrait`}
                  animate={{
                    opacity: showAnimatedPortrait ? 0 : 1,
                    scale: showAnimatedPortrait ? 1.04 : 1,
                  }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />

                {/* Hover Animated Version (me_animated-version.jpg) */}
                <motion.img
                  src={PROFILE.animatedPortraitUrl}
                  alt={`${PROFILE.firstName} animated portrait`}
                  animate={{
                    opacity: showAnimatedPortrait ? 1 : 0,
                    scale: showAnimatedPortrait ? 1 : 0.96,
                  }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full bg-white object-cover object-top"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT ME PREVIEW CARD (Image 2 bottom) — Centered in viewport */}
      <section aria-labelledby="about-preview-heading" className="mx-auto flex min-h-screen max-w-5xl items-center justify-center px-6 py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full rounded-[28px] border border-rio-red/40 bg-sea-salt p-7 shadow-[0_10px_34px_rgba(138,34,50,0.06)] sm:p-10 md:p-12"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <PillBadge>About me!</PillBadge>

              <h2
                id="about-preview-heading"
                className="mt-5 font-sans text-3xl leading-tight font-medium text-ink sm:text-[2.35rem]"
              >
                Get to know{' '}
                <span className="font-serif font-bold text-rio-red">ME</span>
                <br />
                more
              </h2>

              <div className="mt-4 h-1.5 w-24 rounded-full bg-rio-red" />

              <p className="mt-6 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                {PROFILE.aboutBio}
              </p>

              <Link
                to="/about"
                className="group mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-rio-red transition-colors hover:text-rio-red-dark"
              >
                <span>Read my full story</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Right 2x2 Gallery Grid (Image 2 right inside About card) */}
            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              {ABOUT_GALLERY_SLOTS.map((slot, idx) => {
                const Icon = SLOT_ICONS[idx % SLOT_ICONS.length]
                return (
                  <motion.div
                    key={slot.id}
                    whileHover={{ y: -4, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="group relative flex aspect-square flex-col justify-between overflow-hidden rounded-xl border border-rio-red/12 bg-[#ddd8d8]/90 p-4 transition-colors duration-300 hover:border-rio-red/40 hover:bg-lotus/55"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sea-salt/90 text-rio-red shadow-xs">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-[10px] font-bold tracking-wider text-rio-red/70 uppercase">
                        0{idx + 1}
                      </span>
                    </div>

                    <div>
                      <p className="text-xs font-bold text-ink sm:text-sm">
                        {slot.label}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-ink-muted opacity-85">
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
      <section aria-labelledby="selected-projects-heading" className="mx-auto max-w-5xl px-6 py-16 sm:py-22">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <PillBadge>My Curated Works</PillBadge>
            <h2
              id="selected-projects-heading"
              className="mt-4 font-serif text-4xl font-bold tracking-tight text-ink sm:text-[2.75rem]"
            >
              Selected Projects
            </h2>
          </div>

          {/* Filter Pills: All | Graphic Arts | Web Systems */}
          <div className="flex flex-wrap items-center gap-2.5" role="tablist" aria-label="Project categories">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer rounded-full px-5 py-2 text-xs font-bold transition-all duration-200 sm:text-sm ${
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

        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Narrative / Dynamic Spotlight Column */}
          <div className="space-y-6 lg:col-span-6">
            <AnimatePresence mode="wait">
              {hoveredProject ? (
                <motion.div
                  key={hoveredProject.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-2xl border border-rio-red/25 bg-sea-salt-light/85 p-6 shadow-xs"
                >
                  <span className="text-xs font-bold tracking-wider text-rio-red uppercase">
                    {hoveredProject.category} · {hoveredProject.year}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-ink">
                    {hoveredProject.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-rio-red">
                    {hoveredProject.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">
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
                  className="space-y-5 text-sm leading-relaxed text-ink-muted sm:text-[15px]"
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
          <motion.div layout className="grid grid-cols-2 gap-3.5 lg:col-span-6">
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
                    className={`group flex aspect-square cursor-pointer flex-col justify-between overflow-hidden rounded-xl border p-3 text-left shadow-xs transition-shadow hover:shadow-lg sm:p-3.5 ${getCheckerboardStyle(
                      index,
                    )}`}
                  >
                    {/* Mini screenshot preview inside the checkerboard card */}
                    <div className="relative h-[56%] w-full overflow-hidden rounded-lg border border-black/10 bg-sea-salt/20">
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
