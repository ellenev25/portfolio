import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react'
import type { ProjectItem } from '../data/portfolioData'

interface ProjectModalProps {
  project: ProjectItem | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    setActiveSlide(0)
  }, [project?.id])

  useEffect(() => {
    if (!project) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && project.gallery.length > 1) {
        setActiveSlide((prev) => (prev + 1) % project.gallery.length)
      }
      if (e.key === 'ArrowLeft' && project.gallery.length > 1) {
        setActiveSlide((prev) => (prev - 1 + project.gallery.length) % project.gallery.length)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [project, onClose])

  const slides = project ? (project.gallery.length > 0 ? project.gallery : [project.imageUrl]) : []
  const currentImg = slides[activeSlide] ?? slides[0]

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-rio-red/35 bg-sea-salt p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-lotus/90 text-rio-red transition-colors hover:bg-rio-red hover:text-sea-salt"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="rounded-full bg-rio-red px-3 py-1 text-xs font-semibold text-sea-salt">
                {project.category}
              </span>
              <span className="rounded-full border border-rio-red/35 bg-lotus/70 px-3 py-1 text-xs font-medium text-ink">
                {project.status} · {project.year}
              </span>
            </div>

            <h3 className="mt-4 font-serif text-2xl font-bold text-ink sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-semibold text-rio-red">{project.role}</p>

            {/* Interactive Real Screenshot Showcase */}
            <div className="mt-5">
              <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl border border-rio-red/25 bg-[#201618]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImg}
                    src={currentImg}
                    alt={`${project.title} screenshot ${activeSlide + 1}`}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="max-h-full max-w-full object-contain"
                  />
                </AnimatePresence>

                {slides.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
                      }
                      aria-label="Previous screenshot"
                      className="absolute left-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-sea-salt/90 text-rio-red shadow-md transition-colors hover:bg-rio-red hover:text-sea-salt"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
                      aria-label="Next screenshot"
                      className="absolute right-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-sea-salt/90 text-rio-red shadow-md transition-colors hover:bg-rio-red hover:text-sea-salt"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <span className="absolute right-3 bottom-3 rounded-full bg-ink/75 px-3 py-1 text-[11px] font-bold text-sea-salt backdrop-blur-xs">
                      {activeSlide + 1} / {slides.length}
                    </span>
                  </>
                )}
              </div>

              {/* Thumbnail Strip when multiple screenshots exist */}
              {slides.length > 1 && (
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {slides.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`View image ${idx + 1}`}
                      className={`h-13 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all ${
                        idx === activeSlide
                          ? 'border-rio-red ring-2 ring-rio-red/25'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={src}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
              {project.fullDescription}
            </p>

            <div className="mt-6">
              <h4 className="text-xs font-bold tracking-wider text-rio-red uppercase">
                Key Highlights
              </h4>
              <ul className="mt-3 space-y-2">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rio-red" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="text-xs font-bold tracking-wider text-rio-red uppercase">
                Tools &amp; Stack
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-rio-red/30 bg-sea-salt-light px-3 py-1 text-xs font-semibold text-ink"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
