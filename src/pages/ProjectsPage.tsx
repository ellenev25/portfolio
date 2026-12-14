import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Eye, Sparkles, Images } from 'lucide-react'
import {
  FEATURED_PROJECT,
  PROJECTS,
  type ArchiveTab,
  type ProjectItem,
} from '../data/portfolioData'
import { ProjectModal } from '../components/ProjectModal'

const ARCHIVE_TABS: ArchiveTab[] = ['All', 'Systems', 'Web Systems', 'UI/UX', 'Graphics']

export function ProjectsPage() {
  const [activeTab, setActiveTab] = useState<ArchiveTab>('All')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const filteredProjects = useMemo(() => {
    if (activeTab === 'All') return PROJECTS
    return PROJECTS.filter((project) => project.archiveTags.includes(activeTab))
  }, [activeTab])

  const getTabCount = (tab: ArchiveTab) =>
    tab === 'All'
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.archiveTags.includes(tab)).length

  return (
    <div className="bg-sea-salt pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-42">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* FEATURED PROJECT BANNER — PioQuest! */}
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
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-rio-red px-3.5 py-1 text-[11px] font-bold tracking-wide text-sea-salt shadow-xs sm:px-4">
                  Featured Project
                </span>
                <span className="rounded-full border border-rio-red/35 bg-sea-salt/80 px-3 py-1 text-[11px] font-semibold text-rio-red">
                  {FEATURED_PROJECT.role}
                </span>
              </div>

              <h1
                id="featured-project-heading"
                className="text-fluid-h1 mt-3 font-serif font-bold tracking-tight text-ink sm:mt-3.5"
              >
                {FEATURED_PROJECT.title}
              </h1>

              <p className="text-fluid-small mt-2.5 text-ink/85 sm:mt-3">
                {FEATURED_PROJECT.fullDescription}
              </p>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-2.5">
                {['Website', 'Game', 'Project Lead & QA'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-rio-red/50 bg-sea-salt-light px-3.5 py-1 text-xs font-bold text-rio-red sm:px-4"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Preview System CTA */}
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(FEATURED_PROJECT)}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-rio-red px-5 py-2.5 text-xs font-bold text-sea-salt shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-rio-red-dark sm:text-sm"
                >
                  <Eye className="h-4 w-4" />
                  <span>Preview System ({FEATURED_PROJECT.gallery.length} screens)</span>
                </button>
              </div>
            </div>

            {/* Right Real Poster Preview */}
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
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1 text-[10px] font-bold text-sea-salt backdrop-blur-xs">
                  <Images className="h-3 w-3" />
                  <span>{FEATURED_PROJECT.gallery.length} screens</span>
                </span>
              </button>
            </div>
          </div>
        </motion.section>

        {/* FOLDER-TABBED PROJECTS ARCHIVE */}
        <section aria-label="Project archive" className="mt-9 sm:mt-10">
          {/* Folder Tabs Row */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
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
                  className={`relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-t-2xl px-4 py-2 text-xs font-bold whitespace-nowrap transition-colors duration-200 sm:px-6 sm:py-3 sm:text-sm ${
                    isActive
                      ? 'z-10 -mb-px border-x border-t border-rio-red/25 bg-sea-salt-light text-ink'
                      : 'border-x border-t border-transparent bg-lotus/80 text-ink/75 hover:bg-lotus hover:text-ink'
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                      isActive
                        ? 'bg-rio-red text-sea-salt'
                        : 'bg-sea-salt/70 text-rio-red'
                    }`}
                  >
                    {getTabCount(tab)}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Folder Content Panel */}
          <div className="relative rounded-b-[22px] rounded-tr-[22px] border border-rio-red/25 bg-sea-salt-light p-4 shadow-[0_10px_28px_rgba(138,34,50,0.05)] sm:rounded-b-[26px] sm:rounded-tr-[26px] sm:p-7">
            <motion.div
              layout
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-rio-red/18 bg-[#fbf7f4] p-3 shadow-[0_4px_14px_rgba(138,34,50,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-rio-red/40 hover:shadow-[0_12px_26px_rgba(138,34,50,0.12)]"
                  >
                    {/* Clickable Thumbnail */}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Preview ${project.title}`}
                      className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-xl border border-rio-red/12 bg-[#1e1517] text-left"
                    >
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute top-2 left-2 rounded-full bg-sea-salt/92 px-2.5 py-0.5 text-[10px] font-bold text-rio-red shadow-xs backdrop-blur-xs">
                        {project.status}
                      </span>
                      {project.gallery.length > 1 && (
                        <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full bg-ink/80 px-2.5 py-0.5 text-[10px] font-bold text-sea-salt backdrop-blur-xs">
                          <Images className="h-2.5 w-2.5" />
                          <span>{project.gallery.length}</span>
                        </span>
                      )}
                    </button>

                    {/* Details + Description */}
                    <div className="flex flex-1 flex-col justify-between px-1 pt-3.5 pb-1">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h2 className="font-serif text-base leading-snug font-bold text-ink transition-colors group-hover:text-rio-red sm:text-[1.05rem]">
                            {project.title}
                          </h2>
                          <span className="shrink-0 text-[11px] font-bold text-ink-muted">
                            {project.year}
                          </span>
                        </div>

                        <p className="mt-1 text-[11px] font-bold text-rio-red">
                          {project.role}
                        </p>

                        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-ink-muted">
                          {project.shortDescription}
                        </p>
                      </div>

                      {/* Intuitive Preview CTA Button */}
                      <div className="mt-4 border-t border-rio-red/12 pt-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-rio-red px-4 py-2 text-xs font-bold text-sea-salt shadow-xs transition-colors hover:bg-rio-red-dark"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>
                            {project.previewLabel}
                            {project.gallery.length > 1
                              ? ` (${project.gallery.length})`
                              : ''}
                          </span>
                        </button>
                      </div>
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
