import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X, CheckCircle2, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import type { ProjectItem } from '../data/portfolioData'

interface ProjectModalProps {
  project: ProjectItem | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeSlide, setActiveSlide] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  useEffect(() => {
    setActiveSlide(0)
    setLightboxOpen(false)
  }, [project?.id])

  useEffect(() => {
    if (!project) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false)
        } else {
          onClose()
        }
      }
      if (e.key === 'ArrowRight' && project.gallery.length > 1) {
        setActiveSlide((prev) => (prev + 1) % project.gallery.length)
      }
      if (e.key === 'ArrowLeft' && project.gallery.length > 1) {
        setActiveSlide((prev) => (prev - 1 + project.gallery.length) % project.gallery.length)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [project, lightboxOpen, onClose])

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
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-3 backdrop-blur-xs sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-rio-red/35 bg-sea-salt p-4 shadow-2xl sm:rounded-3xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-lotus/90 text-rio-red transition-colors hover:bg-rio-red hover:text-sea-salt sm:top-5 sm:right-5"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-11">
              <span className="rounded-full bg-rio-red px-3 py-1 text-[11px] font-semibold text-sea-salt sm:text-xs">
                {project.category}
              </span>
              <span className="rounded-full border border-rio-red/35 bg-lotus/70 px-3 py-1 text-[11px] font-medium text-ink sm:text-xs">
                {project.status} · {project.year}
              </span>
            </div>

            <h3 className="text-fluid-h2 mt-3.5 font-serif font-bold text-ink sm:mt-4">
              {project.title}
            </h3>
            <p className="mt-1 text-xs font-semibold text-rio-red sm:text-sm">{project.role}</p>

            {/* Interactive Real Screenshot Showcase — Click image to open full-screen viewer */}
            <div className="mt-4 sm:mt-5">
              <div className="group/preview relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-rio-red/25 bg-[#201618] sm:rounded-2xl">
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Click to view full-size image"
                  className="flex h-full w-full cursor-zoom-in items-center justify-center focus:outline-none"
                >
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
                </button>

                {/* Subtle full-size view pill hint */}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="absolute top-2.5 right-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-ink/75 px-3 py-1 text-[10px] font-bold text-sea-salt opacity-90 backdrop-blur-xs transition-all hover:bg-rio-red sm:top-3 sm:right-3 sm:opacity-0 sm:group-hover/preview:opacity-100"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                  <span>View full size</span>
                </button>

                {slides.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
                      }}
                      aria-label="Previous screenshot"
                      className="absolute left-2 z-10 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-sea-salt/90 text-rio-red shadow-md transition-colors hover:bg-rio-red hover:text-sea-salt sm:left-3 sm:h-9 sm:w-9"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setActiveSlide((prev) => (prev + 1) % slides.length)
                      }}
                      aria-label="Next screenshot"
                      className="absolute right-2 z-10 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-sea-salt/90 text-rio-red shadow-md transition-colors hover:bg-rio-red hover:text-sea-salt sm:right-3 sm:h-9 sm:w-9"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <span className="pointer-events-none absolute right-2.5 bottom-2.5 rounded-full bg-ink/75 px-2.5 py-0.5 text-[10px] font-bold text-sea-salt backdrop-blur-xs sm:right-3 sm:bottom-3 sm:px-3 sm:py-1 sm:text-[11px]">
                      {activeSlide + 1} / {slides.length}
                    </span>
                  </>
                )}
              </div>

              {/* Thumbnail Strip when multiple screenshots exist */}
              {slides.length > 1 && (
                <div className="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto pb-1 sm:mt-3">
                  {slides.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`View image ${idx + 1}`}
                      className={`h-11 w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all sm:h-13 sm:w-20 ${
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

            <p className="text-fluid-body mt-4 text-ink-muted sm:mt-5">
              {project.fullDescription}
            </p>

            <div className="mt-5 sm:mt-6">
              <h4 className="text-xs font-bold tracking-wider text-rio-red uppercase">
                Key Highlights
              </h4>
              <ul className="mt-2.5 space-y-2 sm:mt-3">
                {project.highlights.map((item) => (
                  <li key={item} className="text-fluid-small flex items-start gap-2.5 text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rio-red" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 sm:mt-6">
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

          {/* Full-Screen Lightbox Image Viewer */}
          <AnimatePresence>
            {lightboxOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={(e) => {
                  e.stopPropagation()
                  setLightboxOpen(false)
                }}
                className="fixed inset-0 z-[70] flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm sm:p-8"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setLightboxOpen(false)
                  }}
                  aria-label="Close full-screen image"
                  className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-sea-salt/90 text-rio-red shadow-lg transition-colors hover:bg-rio-red hover:text-sea-salt sm:top-6 sm:right-6"
                >
                  <X className="h-5 w-5" />
                </button>

                {slides.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
                      }}
                      aria-label="Previous full-screen image"
                      className="absolute left-3 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-sea-salt/90 text-rio-red shadow-lg transition-colors hover:bg-rio-red hover:text-sea-salt sm:left-6"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setActiveSlide((prev) => (prev + 1) % slides.length)
                      }}
                      aria-label="Next full-screen image"
                      className="absolute right-3 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-sea-salt/90 text-rio-red shadow-lg transition-colors hover:bg-rio-red hover:text-sea-salt sm:right-6"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}

                <motion.img
                  key={`lightbox-${currentImg}`}
                  src={currentImg}
                  alt={`${project.title} full view ${activeSlide + 1}`}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                  onClick={(e) => e.stopPropagation()}
                  className="max-h-[88svh] max-w-[92vw] rounded-xl object-contain shadow-2xl"
                />

                <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-ink/80 px-4 py-1.5 text-xs font-semibold text-sea-salt backdrop-blur-xs">
                  {project.title}
                  {slides.length > 1 ? ` · ${activeSlide + 1} / ${slides.length}` : ''}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
