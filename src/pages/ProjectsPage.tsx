import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Play, Sparkles, Images } from 'lucide-react'
import {
  FEATURED_PROJECT,
  PROJECTS,
  type ArchiveTab,
  type ProjectItem,
} from '../data/portfolioData'
import { ProjectModal } from '../components/ProjectModal'

const ARCHIVE_TABS: ArchiveTab[] = ['All', 'Systems', 'UI/UX', 'Web Dev', 'Graphics']

export function ProjectsPage() {
  const [activeTab, setActiveTab] = useState<ArchiveTab>('All')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const filteredProjects = useMemo(() => {
    if (activeTab === 'All') return PROJECTS
    return PROJECTS.filter((project) => project.archiveTags.includes(activeTab))
  }, [activeTab])

  return (
    <div className="bg-sea-salt pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-42">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* FEATURED PROJECT BANNER — PioQuest! (Mockup 4 top) */}
        <motion.section
          aria-labelledby="featured-project-heading"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[24px] border border-rio-red/25 bg-lotus p-5 shadow-[0_10px_30px_rgba(138,34,50,0.08)] sm:rounded-[28px] sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12">
            {/* Left Details */}
            <div className="order-2 lg:order-1 lg:col-span-7">
              <span className="inline-flex items-center rounded-full bg-rio-red px-3.5 py-1 text-[11px] font-bold tracking-wide text-sea-salt shadow-xs sm:px-4">
                Featured Project
              </span>

              <h1
                id="featured-project-heading"
                className="text-fluid-h1 mt-3 font-serif font-bold tracking-tight text-ink sm:mt-3.5"
              >
                {FEATURED_PROJECT.title}
              </h1>

              <p className="text-fluid-small mt-2.5 text-ink/85 sm:mt-3">
                {FEATURED_PROJECT.fullDescription}
              </p>

              {/* Website / Game Tags */}
              <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-2.5">
                {['Website', 'Game'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-rio-red/50 bg-sea-salt-light px-3.5 py-1 text-xs font-bold text-rio-red sm:px-4"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* View Details CTA */}
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(FEATURED_PROJECT)}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full bg-rio-red px-5 py-2 text-xs font-bold text-sea-salt shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-rio-red-dark sm:text-sm"
                >
                  <span>View Details</span>
                  <Play className="h-3 w-3 fill-current" />
                </button>
              </div>
            </div>

            {/* Right Real Poster Preview (appears on top on mobile for visual impact) */}
            <div className="order-1 lg:order-2 lg:col-span-5">
              <button
                type="button"
                onClick={() => setSelectedProject(FEATURED_PROJECT)}
                className="group relative flex aspect-[4/3] w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-rio-red/25 bg-[#1b1416] shadow-md transition-transform duration-300 hover:scale-[1.015]"
              >
                <img
                  src={FEATURED_PROJECT.imageUrl}
                  alt={FEATURED_PROJECT.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-ink/75 px-3 py-1 text-[10px] font-bold text-sea-salt backdrop-blur-xs">
                  <Images className="h-3 w-3" />
                  <span>{FEATURED_PROJECT.gallery.length} screens</span>
                </span>
              </button>
            </div>
          </div>
        </motion.section>

        {/* FOLDER-TABBED PROJECTS ARCHIVE (Mockup 4 middle) */}
        <section aria-label="Project archive" className="mt-9 sm:mt-10">
          {/* Folder Tabs Row — Always stays a clean single row (horizontally scrollable on tiny screens) */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="no-scrollbar flex flex-nowrap items-end gap-1 overflow-x-auto px-1 sm:gap-2"
          >
            {ARCHIVE_TABS.map((tab) => {
              const isActive = activeTab === tab
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`relative shrink-0 cursor-pointer rounded-t-2xl px-4 py-2 text-xs font-bold whitespace-nowrap transition-colors duration-200 sm:px-7 sm:py-3 sm:text-sm ${
                    isActive
                      ? 'z-10 -mb-px border-x border-t border-rio-red/25 bg-sea-salt-light text-ink'
                      : 'border-x border-t border-transparent bg-lotus/80 text-ink/75 hover:bg-lotus hover:text-ink'
                  }`}
                >
                  {tab}
                </button>
              )
            })}
          </div>

          {/* Folder Content Panel */}
          <div className="relative rounded-b-[22px] rounded-tr-[22px] border border-rio-red/25 bg-sea-salt-light p-4 shadow-[0_10px_28px_rgba(138,34,50,0.05)] sm:rounded-b-[26px] sm:rounded-tr-[26px] sm:p-7">
            <motion.div
              layout
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => setSelectedProject(project)}
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-rio-red/12 bg-[#fbf7f4] p-2.5 shadow-[0_4px_14px_rgba(138,34,50,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-rio-red/35 hover:shadow-[0_10px_24px_rgba(138,34,50,0.12)]"
                  >
                    {/* Real Project Thumbnail */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-rio-red/10 bg-[#1e1517]">
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {project.gallery.length > 1 && (
                        <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full bg-ink/75 px-2.5 py-0.5 text-[10px] font-bold text-sea-salt backdrop-blur-xs">
                          <Images className="h-2.5 w-2.5" />
                          <span>{project.gallery.length}</span>
                        </span>
                      )}
                    </div>

                    {/* Caption */}
                    <div className="px-1.5 pt-3 pb-1">
                      <h2 className="text-sm font-bold text-ink transition-colors group-hover:text-rio-red">
                        {project.title}
                      </h2>
                      <p className="mt-0.5 text-[11px] font-medium text-ink-muted">
                        {project.bracketLabel}
                      </p>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* Bottom Collaboration Strip */}
        <section className="mt-10 flex flex-col items-center justify-between gap-5 rounded-[24px] border border-rio-red/40 bg-lotus p-6 text-center sm:mt-14 sm:flex-row sm:rounded-[28px] sm:p-9 sm:text-left lg:p-10">
          <div className="flex flex-col items-center gap-3.5 sm:flex-row sm:items-start sm:gap-4">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rio-red text-sea-salt">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-serif text-xl font-bold text-ink sm:text-2xl">
                Have a project in mind?
              </h2>
              <p className="text-fluid-small mt-1 text-ink-muted">
                Let&apos;s plan, design, test, and launch something thoughtful together.
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-rio-red px-6 py-3 text-sm font-bold text-sea-salt transition-colors hover:bg-rio-red-dark sm:w-auto"
          >
            <span>Lets Collaborate!</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}
