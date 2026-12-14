import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowDown,
  Briefcase,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Compass,
  Cpu,
  FileSpreadsheet,
  FolderKanban,
  Globe2,
  Image as ImageIcon,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  X,
  BarChart3,
  Clock3,
  Ticket,
} from 'lucide-react'
import {
  INTERNSHIP_INFO,
  INTERNSHIP_WEEKS,
  WEEKDAYS,
  type InternshipWeek,
  type Weekday,
} from '../data/internshipData'
import { PillBadge } from '../components/PillBadge'

// Desktop 5-column Bento layout mirroring Mockup 2 with all 15 unique weeks (W01–W15)
const BENTO_COLUMNS: { week: number; sizeClass: string }[][] = [
  [
    { week: 1, sizeClass: 'min-h-[120px]' },
    { week: 6, sizeClass: 'min-h-[125px]' },
    { week: 9, sizeClass: 'flex-1 min-h-[215px]' },
  ],
  [
    { week: 2, sizeClass: 'min-h-[115px]' },
    { week: 7, sizeClass: 'min-h-[205px]' },
    { week: 12, sizeClass: 'flex-1 min-h-[145px]' },
  ],
  [
    { week: 3, sizeClass: 'min-h-[104px]' },
    { week: 8, sizeClass: 'min-h-[106px]' },
    { week: 10, sizeClass: 'min-h-[118px]' },
    { week: 13, sizeClass: 'flex-1 min-h-[108px]' },
  ],
  [
    { week: 4, sizeClass: 'min-h-[228px]' },
    { week: 11, sizeClass: 'flex-1 min-h-[228px]' },
  ],
  [
    { week: 5, sizeClass: 'min-h-[154px]' },
    { week: 15, sizeClass: 'min-h-[164px]' },
    { week: 14, sizeClass: 'flex-1 min-h-[138px]' },
  ],
]

const ROLE_ICONS = [ShieldCheck, FileSpreadsheet, Users, Cpu]
const PRODUCT_ICONS = [Layers, BarChart3, Clock3, Ticket]

const HERO_METRICS = [
  { icon: Calendar, value: '15', label: 'Weeks' },
  { icon: FolderKanban, value: '5+', label: 'Projects' },
  { icon: Briefcase, value: 'QA & PM', label: 'Dual Role' },
  { icon: Layers, value: 'Odoo ERP', label: 'Core Stack' },
]

interface BentoCardProps {
  weekData: InternshipWeek
  sizeClass: string
  isSelected: boolean
  onSelect: () => void
}

function BentoWeekCard({ weekData, sizeClass, isSelected, onSelect }: BentoCardProps) {
  const { bentoVariant, code, title, summary, coverImage } = weekData

  const isFullRed = bentoVariant === 'rio-red'
  const isSplitRed = bentoVariant === 'split-red'
  const isSplitWhite = bentoVariant === 'split-white'
  const isWhite = bentoVariant === 'white'

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      whileHover={{ y: -3, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className={`group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-xl border text-left transition-all duration-200 ${sizeClass} ${
        isSelected
          ? 'border-rio-red ring-2 ring-rio-red ring-offset-2 ring-offset-sea-salt shadow-md'
          : 'border-rio-red/20 hover:border-rio-red/55 hover:shadow-sm'
      } ${
        isFullRed
          ? 'bg-[#641120] text-sea-salt'
          : isWhite
            ? 'bg-sea-salt-light text-ink'
            : 'bg-[#dedada] text-ink'
      }`}
    >
      {/* Top / Main Visual Area */}
      <div
        className={`relative flex flex-1 flex-col justify-between overflow-hidden ${
          coverImage ? 'min-h-[84px]' : 'p-2.5'
        }`}
      >
        {coverImage ? (
          <>
            <img
              src={coverImage}
              alt={`${code} — ${title}`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              className={`absolute inset-0 ${
                isFullRed
                  ? 'bg-gradient-to-t from-[#641120] via-[#641120]/45 to-black/20'
                  : isSplitRed || isSplitWhite
                    ? 'bg-gradient-to-b from-black/35 via-transparent to-black/15'
                    : 'bg-gradient-to-t from-ink/82 via-ink/25 to-black/20'
              }`}
            />

            <div className="relative z-10 flex items-center justify-between gap-1 p-2">
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase backdrop-blur-xs ${
                  isSelected
                    ? 'bg-rio-red text-sea-salt'
                    : 'bg-ink/60 text-sea-salt-light'
                }`}
              >
                {code}
              </span>
              {isSelected && (
                <span className="h-2.5 w-2.5 rounded-full bg-sea-salt ring-2 ring-rio-red" />
              )}
            </div>

            {!isSplitRed && !isSplitWhite && (
              <div className="relative z-10 mt-auto p-2.5 pt-4">
                <p className="line-clamp-2 text-[11px] leading-snug font-bold text-white drop-shadow-xs">
                  {title}
                </p>
                {isFullRed && (
                  <p className="mt-0.5 line-clamp-2 text-[9px] leading-tight text-lotus">
                    {summary}
                  </p>
                )}
              </div>
            )}
          </>
        ) : (
          <>
            <div className="flex items-center justify-between gap-1">
              <span className="rounded-full bg-lotus/70 px-2 py-0.5 text-[10px] font-bold tracking-wider text-rio-red uppercase">
                {code}
              </span>
              {isSelected && <span className="h-2 w-2 rounded-full bg-rio-red" />}
            </div>
            <div className="mt-auto pt-2">
              <p className="line-clamp-2 text-[11px] leading-snug font-bold text-ink">
                {title}
              </p>
              <p className="mt-1 line-clamp-2 text-[10px] leading-tight text-ink-muted">
                {summary}
              </p>
            </div>
          </>
        )}
      </div>

      {/* Bottom accent strip for split cards */}
      {(isSplitWhite || isSplitRed) && (
        <div
          className={`relative z-10 px-2.5 py-2 ${
            isSplitRed
              ? 'bg-[#641120] text-sea-salt'
              : 'border-t border-rio-red/15 bg-sea-salt-light text-ink'
          }`}
        >
          <p className="line-clamp-1 text-[10px] font-bold">{title}</p>
          <p
            className={`mt-0.5 line-clamp-1 text-[9px] ${
              isSplitRed ? 'text-lotus/90' : 'text-ink-muted'
            }`}
          >
            {summary}
          </p>
        </div>
      )}
    </motion.button>
  )
}

export function OjtJourneyPage() {
  const [selectedWeek, setSelectedWeek] = useState<number | null>(null)
  const [selectedDay, setSelectedDay] = useState<Weekday>('Monday')
  const [photoIndex, setPhotoIndex] = useState<number>(0)
  const [heroPhotoIdx, setHeroPhotoIdx] = useState<number>(0)
  const weeklyTasksRef = useRef<HTMLElement | null>(null)

  const heroPhotos = INTERNSHIP_INFO.heroImages
  const activeHeroPhoto = heroPhotos[heroPhotoIdx] ?? heroPhotos[0]

  const currentWeekData =
    selectedWeek !== null
      ? (INTERNSHIP_WEEKS.find((w) => w.week === selectedWeek) ?? null)
      : null
  const currentDayLog = currentWeekData ? currentWeekData.days[selectedDay] : null
  const photos = currentDayLog ? currentDayLog.photos : []

  const handleSelectWeek = (weekNum: number) => {
    setSelectedWeek(weekNum)
    setPhotoIndex(0)
    const nextWeek = INTERNSHIP_WEEKS.find((w) => w.week === weekNum)
    if (nextWeek) {
      const firstActiveDay =
        WEEKDAYS.find((d) => !nextWeek.days[d].statusBadge) ?? 'Monday'
      setSelectedDay(firstActiveDay)
    }

    setTimeout(() => {
      weeklyTasksRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 90)
  }

  const handleCloseTasks = () => {
    setSelectedWeek(null)
    setPhotoIndex(0)
  }

  const handleSelectDay = (day: Weekday) => {
    setSelectedDay(day)
    setPhotoIndex(0)
  }

  const handleNextPhoto = () => {
    if (photos.length <= 1) return
    setPhotoIndex((prev) => (prev + 1) % photos.length)
  }

  const handlePrevPhoto = () => {
    if (photos.length <= 1) return
    setPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length)
  }

  const fillPercent = selectedWeek !== null ? (selectedWeek / 15) * 100 : 0
  const pointerLeftPercent =
    selectedWeek !== null ? ((selectedWeek - 0.5) / 15) * 100 : 0

  const stackDepth = Math.min(3, photos.length)
  const stackOffsets = Array.from({ length: stackDepth }, (_, i) => stackDepth - 1 - i)

  return (
    <div className="bg-sea-salt pb-16 sm:pb-20">
      {/* SECTION 1: OJT HERO HEADER — Velenda Palette & Editorial Layout */}
      <section className="mx-auto max-w-5xl px-4 pt-28 pb-12 sm:px-6 sm:pt-36 sm:pb-16 lg:pt-40">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative & Quick Chips */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <PillBadge className="gap-1.5">
              <Briefcase className="h-3.5 w-3.5 text-rio-red" />
              <span>OJT / Internship Experience</span>
            </PillBadge>

            <h1 className="text-fluid-display mt-4 font-sans font-bold tracking-tight text-ink sm:mt-5">
              My{' '}
              <span className="font-serif italic text-rio-red">Internship</span>{' '}
              Journey
            </h1>

            <p className="text-fluid-body mt-4 text-ink-muted">
              Across <strong className="font-semibold text-ink">15 weeks</strong> at{' '}
              <strong className="font-semibold text-ink">{INTERNSHIP_INFO.company}</strong>, I
              applied academic fundamentals to live enterprise systems — contributing as a{' '}
              <span className="font-semibold text-rio-red">{INTERNSHIP_INFO.roles}</span> across
              Odoo ERP implementations, technical documentation, and QA workflows.
            </p>

            <p className="text-fluid-small mt-3 text-ink-muted/90">
              From onboarding and functional requirements to Go-Live client preparations, test
              automation research, and final turnover — explore every milestone below.
            </p>

            {/* Info Chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-rio-red/25 bg-sea-salt-light px-3 py-1.5 text-[11px] font-semibold text-ink shadow-2xs">
                <Briefcase className="h-3.5 w-3.5 text-rio-red" />
                {INTERNSHIP_INFO.roles}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-rio-red/25 bg-sea-salt-light px-3 py-1.5 text-[11px] font-semibold text-ink shadow-2xs">
                <Calendar className="h-3.5 w-3.5 text-rio-red" />
                {INTERNSHIP_INFO.duration}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-rio-red/25 bg-sea-salt-light px-3 py-1.5 text-[11px] font-semibold text-ink shadow-2xs">
                <MapPin className="h-3.5 w-3.5 text-rio-red" />
                {INTERNSHIP_INFO.shortLocation}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#weekly-journey"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-rio-red px-5 py-2.5 text-xs font-bold text-sea-salt shadow-[0_8px_20px_rgba(138,34,50,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-rio-red-dark sm:px-6 sm:text-sm"
              >
                <span>Explore Weekly Log</span>
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>

              <a
                href="#my-role"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-rio-red/45 bg-sea-salt-light px-5 py-2.5 text-xs font-bold text-rio-red transition-colors hover:bg-lotus/55 sm:px-6 sm:text-sm"
              >
                My Role &amp; Contributions
              </a>
            </div>
          </motion.div>

          {/* Right Framed OJT Photo Switcher (2 Team Photos) + 4 Metric Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative">
              {/* Subtle tilted Lotus backdrop frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1.5 rotate-1 rounded-[26px] border border-rio-red/30 bg-lotus/40"
              />
              <div className="group/hero relative aspect-[16/10] w-full overflow-hidden rounded-[22px] border border-rio-red/45 bg-ink/10 shadow-[0_14px_34px_rgba(138,34,50,0.12)]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeHeroPhoto.src}
                    src={activeHeroPhoto.src}
                    alt={activeHeroPhoto.caption}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => setHeroPhotoIdx((i) => (i + 1) % heroPhotos.length)}
                    className="h-full w-full cursor-pointer object-cover"
                  />
                </AnimatePresence>

                {/* Prev / Next arrows for the 2 team photos */}
                <button
                  type="button"
                  onClick={() =>
                    setHeroPhotoIdx((i) => (i - 1 + heroPhotos.length) % heroPhotos.length)
                  }
                  aria-label="Previous team photo"
                  className="absolute top-1/2 left-2.5 z-10 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-sea-salt/90 text-rio-red shadow-md transition-all hover:bg-rio-red hover:text-sea-salt"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setHeroPhotoIdx((i) => (i + 1) % heroPhotos.length)}
                  aria-label="Next team photo"
                  className="absolute top-1/2 right-2.5 z-10 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-sea-salt/90 text-rio-red shadow-md transition-all hover:bg-rio-red hover:text-sea-salt"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

                <div className="pointer-events-none absolute right-0 bottom-0 left-0 flex items-end justify-between gap-2 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent px-4 pt-9 pb-3">
                  <p className="text-xs font-semibold text-sea-salt-light">
                    {activeHeroPhoto.caption}
                  </p>
                  <div className="pointer-events-auto flex items-center gap-1.5">
                    {heroPhotos.map((p, idx) => (
                      <button
                        key={p.src}
                        type="button"
                        onClick={() => setHeroPhotoIdx(idx)}
                        aria-label={`View team photo ${idx + 1}`}
                        className={`h-2 cursor-pointer rounded-full transition-all ${
                          idx === heroPhotoIdx
                            ? 'w-5 bg-sea-salt'
                            : 'w-2 bg-sea-salt/50 hover:bg-sea-salt/80'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Metric Tiles */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
              {HERO_METRICS.map((metric) => {
                const Icon = metric.icon
                return (
                  <div
                    key={metric.label}
                    className="flex flex-col items-center justify-center rounded-2xl border border-rio-red/25 bg-sea-salt-light px-3 py-3.5 text-center shadow-2xs"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-lotus/65 text-rio-red">
                      <Icon className="h-4 w-4" />
                    </span>
                    <p className="mt-2 font-sans text-sm font-extrabold text-ink">
                      {metric.value}
                    </p>
                    <p className="text-[10px] font-bold tracking-wider text-ink-muted uppercase">
                      {metric.label}
                    </p>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: ABOUT THE COMPANY — Redesigned Editorial Showcase (No Personal Names) */}
      <section aria-labelledby="company-heading" className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <PillBadge>About the Company</PillBadge>
          <h2
            id="company-heading"
            className="text-fluid-h1 mt-4 font-serif font-bold tracking-tight text-ink"
          >
            Host Organization
          </h2>
        </motion.div>

        {/* Rich Rio Red Signature Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="relative mt-7 overflow-hidden rounded-[26px] bg-rio-red p-6 text-sea-salt shadow-[0_14px_36px_rgba(138,34,50,0.22)] sm:rounded-[30px] sm:p-8 lg:p-10"
        >
          {/* Decorative soft warm glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-lotus/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-12 h-56 w-56 rounded-full bg-black/15 blur-3xl"
          />

          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-lotus/30 bg-sea-salt font-logo text-2xl tracking-wider text-rio-red shadow-md">
                {INTERNSHIP_INFO.shortCompany}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-sea-salt/15 px-3 py-0.5 text-[10px] font-bold tracking-wider text-lotus uppercase backdrop-blur-xs">
                    <Globe2 className="h-3 w-3" />
                    PSIA Member
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-sea-salt/15 px-3 py-0.5 text-[10px] font-bold tracking-wider text-lotus uppercase backdrop-blur-xs">
                    <Building2 className="h-3 w-3" />
                    10+ Years in Tech
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-bold text-white sm:text-3xl">
                  {INTERNSHIP_INFO.company}
                </h3>
                <p className="mt-1 text-xs font-medium text-lotus sm:text-sm">
                  {INTERNSHIP_INFO.industry}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 rounded-2xl border border-lotus/20 bg-black/15 p-4 text-xs backdrop-blur-xs lg:max-w-xs">
              <p className="inline-flex items-start gap-2 text-sea-salt-light">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lotus" />
                <span className="leading-relaxed">{INTERNSHIP_INFO.address}</span>
              </p>
              <p className="inline-flex items-center gap-2 border-t border-lotus/15 pt-2 font-semibold text-lotus">
                <Briefcase className="h-3.5 w-3.5 shrink-0" />
                <span>{INTERNSHIP_INFO.roles}</span>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom Editorial Bento Grid */}
        <div className="mt-5 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Left: Overview + 2x2 Flagship Platforms */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between rounded-[26px] border border-rio-red/25 bg-sea-salt-light p-6 shadow-xs sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-rio-red uppercase">
                <Sparkles className="h-4 w-4" />
                <span>Who They Are &amp; What They Build</span>
              </div>

              <div className="text-fluid-small mt-4 space-y-3.5 text-ink-muted">
                {INTERNSHIP_INFO.companyOverview.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* 2x2 Flagship Solutions Mini-Cards */}
            <div className="mt-6 border-t border-rio-red/15 pt-5">
              <p className="text-[11px] font-bold tracking-wider text-rio-red uppercase">
                Flagship Platforms &amp; Solutions
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {INTERNSHIP_INFO.companyProductsDetailed.map((prod, idx) => {
                  const Icon = PRODUCT_ICONS[idx % PRODUCT_ICONS.length]
                  return (
                    <div
                      key={prod.name}
                      className="flex items-start gap-3 rounded-2xl border border-rio-red/18 bg-sea-salt p-3.5 transition-colors hover:border-rio-red/40"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lotus/70 text-rio-red">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs font-bold text-ink">{prod.name}</p>
                        <p className="mt-0.5 text-[11px] leading-snug text-ink-muted">
                          {prod.subtitle}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* Right: Stacked Vision + Mission Editorial Cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            {/* Vision Card — Warm Lotus Editorial */}
            <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[26px] border border-rio-red/35 bg-lotus p-6 shadow-xs sm:p-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 right-5 font-serif text-8xl leading-none font-bold text-rio-red/10 select-none"
              >
                “
              </span>
              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rio-red px-3 py-1 text-[10px] font-bold tracking-wider text-sea-salt uppercase">
                  <Compass className="h-3.5 w-3.5" />
                  <span>Company Vision</span>
                </span>
                <p className="mt-4 font-serif text-base leading-relaxed font-semibold text-ink sm:text-lg">
                  &ldquo;{INTERNSHIP_INFO.vision}&rdquo;
                </p>
              </div>
              <p className="mt-4 text-[11px] font-semibold text-rio-red/85">
                {INTERNSHIP_INFO.affiliation}
              </p>
            </div>

            {/* Mission Card — Sea Salt Light with Rio Red Accent Strip */}
            <div className="flex flex-1 flex-col justify-between rounded-[26px] border border-rio-red/25 border-l-4 border-l-rio-red bg-sea-salt-light p-6 shadow-xs sm:p-7">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-rio-red uppercase">
                  <Target className="h-4 w-4" />
                  <span>Company Mission</span>
                </span>
                <p className="mt-3 text-xs leading-relaxed text-ink-muted sm:text-sm">
                  {INTERNSHIP_INFO.mission}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                {['Software & Automation', 'ERP Implementation', 'Quality Standards'].map(
                  (pill) => (
                    <span
                      key={pill}
                      className="rounded-full bg-lotus/60 px-2.5 py-0.5 text-[10px] font-bold text-rio-red"
                    >
                      {pill}
                    </span>
                  ),
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3: MY ROLE & CONTRIBUTIONS */}
      <section
        id="my-role"
        aria-labelledby="my-role-heading"
        className="mx-auto max-w-5xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <PillBadge className="gap-1.5">
            <ClipboardCheck className="h-3.5 w-3.5 text-rio-red" />
            <span>My Role</span>
          </PillBadge>
          <h2
            id="my-role-heading"
            className="text-fluid-h1 mt-4 font-sans font-bold tracking-tight text-ink"
          >
            QA Tester &amp;{' '}
            <span className="font-serif italic text-rio-red">Project Manager Intern</span>
          </h2>
          <p className="text-fluid-small mx-auto mt-2.5 max-w-2xl text-ink-muted">
            Key responsibilities, technical deliverables, and collaborative contributions across
            software testing, documentation, and Odoo ERP workflows.
          </p>
        </motion.div>

        {/* 4 Responsibility Cards */}
        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {INTERNSHIP_INFO.roleResponsibilities.map((item, idx) => {
            const Icon = ROLE_ICONS[idx % ROLE_ICONS.length]
            const isLotusTint = idx === 1 || idx === 2
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`flex flex-col justify-between rounded-[24px] border p-6 transition-transform duration-200 hover:-translate-y-1 sm:p-7 ${
                  isLotusTint
                    ? 'border-rio-red/35 bg-lotus/50'
                    : 'border-rio-red/25 bg-sea-salt-light'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-rio-red text-sea-salt shadow-xs">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-serif text-xl font-bold text-rio-red/35">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="text-fluid-small mt-2 text-ink-muted">{item.summary}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-rio-red/15 pt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-rio-red/25 bg-sea-salt px-3 py-0.5 text-[11px] font-semibold text-rio-red"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Key Projects Handled Strip */}
        <div className="mt-6 rounded-2xl border border-rio-red/25 bg-sea-salt-light px-5 py-4 text-center sm:px-6">
          <p className="text-[11px] font-bold tracking-wider text-rio-red uppercase">
            Key Projects &amp; Systems Supported
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            {INTERNSHIP_INFO.keyProjects.map((proj) => (
              <span
                key={proj}
                className="rounded-full bg-rio-red px-3.5 py-1 text-xs font-semibold text-sea-salt shadow-2xs"
              >
                {proj}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: 15-WEEK INTERACTIVE TIMELINE & BENTO COLLAGE */}
      <section
        id="weekly-journey"
        aria-labelledby="internship-heading"
        className="mx-auto max-w-5xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <PillBadge>OJT - 15 Weeks</PillBadge>
          <h2
            id="internship-heading"
            className="text-fluid-h1 mt-4 font-serif font-semibold tracking-tight text-ink"
          >
            Weekly Progress Gallery
          </h2>
          <p className="text-fluid-small mt-1.5 font-medium text-ink-muted">
            Select a week on the scale or tap any photo below to inspect the daily logs
          </p>
        </motion.div>

        {/* Interactive 15-Week Timeline Progress Pill */}
        <div className="mt-7 sm:mt-8">
          <div className="relative mx-auto max-w-4xl">
            <div className="relative h-9 w-full overflow-hidden rounded-full bg-lotus/70 p-1 shadow-inner sm:h-11">
              <motion.div
                className="absolute top-1 bottom-1 left-1 rounded-full bg-[#6d1422]"
                initial={false}
                animate={{
                  width: selectedWeek !== null ? `calc(${fillPercent}% - 8px)` : '0%',
                  opacity: selectedWeek !== null ? 1 : 0,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              />

              <div className="relative z-10 grid h-full grid-cols-[repeat(15,minmax(0,1fr))] items-center">
                {INTERNSHIP_WEEKS.map((w) => {
                  const isActive = selectedWeek === w.week
                  const isFilled = selectedWeek !== null && w.week <= selectedWeek
                  return (
                    <button
                      key={w.code}
                      type="button"
                      onClick={() => handleSelectWeek(w.week)}
                      aria-label={`Select Week ${w.week}: ${w.title}`}
                      title={`${w.code} (${w.dateRange}): ${w.title}`}
                      className="group relative flex h-full w-full cursor-pointer items-center justify-center focus:outline-none"
                    >
                      <span
                        className={`block rounded-full transition-all duration-200 ${
                          isActive
                            ? 'h-2.5 w-2.5 scale-125 bg-white ring-2 ring-lotus sm:h-3 sm:w-3'
                            : isFilled
                              ? 'h-1.5 w-1.5 bg-sea-salt/90 group-hover:scale-125 sm:h-2 sm:w-2'
                              : 'h-1.5 w-1.5 bg-white/85 group-hover:scale-125 group-hover:bg-rio-red sm:h-2 sm:w-2'
                        }`}
                      />
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Animated Droplet Indicator */}
            <div className="relative mt-2 h-5 w-full sm:h-6">
              <AnimatePresence>
                {selectedWeek !== null && (
                  <motion.div
                    key="week-pointer"
                    initial={{ opacity: 0, y: -4, left: `${pointerLeftPercent}%` }}
                    animate={{ opacity: 1, y: 0, left: `${pointerLeftPercent}%` }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                    className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                      className="text-[#6d1422] sm:h-[18px] sm:w-[18px]"
                    >
                      <path
                        d="M10 2 C12.8 7.5 16.5 10.8 16.5 14 C16.5 17.3 13.6 19 10 19 C6.4 19 3.5 17.3 3.5 14 C3.5 10.8 7.2 7.5 10 2 Z"
                        fill="currentColor"
                      />
                    </svg>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-1 flex flex-wrap items-center justify-center gap-2 px-2 text-center text-xs text-ink-muted">
            {currentWeekData ? (
              <>
                <span className="rounded-full bg-rio-red px-2.5 py-0.5 text-[11px] font-bold text-sea-salt">
                  {currentWeekData.code} · {currentWeekData.dateRange}
                </span>
                <span className="font-semibold text-ink">{currentWeekData.title}</span>
              </>
            ) : (
              <span className="rounded-full border border-rio-red/25 bg-sea-salt-light px-3.5 py-1 text-[11px] font-medium text-ink-muted">
                Tap any dot on the 15-week scale or any photo below to open that week&apos;s tasks
              </span>
            )}
          </div>
        </div>

        {/* Mobile & Tablet Chronological Collage */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:hidden">
          {INTERNSHIP_WEEKS.map((weekObj) => (
            <BentoWeekCard
              key={weekObj.code}
              weekData={weekObj}
              sizeClass="min-h-[145px] sm:min-h-[160px]"
              isSelected={selectedWeek === weekObj.week}
              onSelect={() => handleSelectWeek(weekObj.week)}
            />
          ))}
        </div>

        {/* Desktop 5-Column Bento Collage */}
        <div className="mt-7 hidden grid-cols-5 gap-3 lg:grid">
          {BENTO_COLUMNS.map((column, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-3">
              {column.map(({ week, sizeClass }) => {
                const weekObj = INTERNSHIP_WEEKS.find((w) => w.week === week)!
                return (
                  <BentoWeekCard
                    key={weekObj.code}
                    weekData={weekObj}
                    sizeClass={sizeClass}
                    isSelected={selectedWeek === weekObj.week}
                    onSelect={() => handleSelectWeek(weekObj.week)}
                  />
                )
              })}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: MY TASK THE WHOLE WEEK (Click-to-reveal) */}
      <AnimatePresence>
        {currentWeekData && currentDayLog && (
          <motion.section
            ref={weeklyTasksRef}
            key="weekly-task-section"
            aria-labelledby="weekly-task-heading"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-5xl scroll-mt-24 px-4 pt-10 pb-6 sm:px-6 sm:pt-14 sm:pb-8"
          >
            <div className="relative text-center">
              <h2
                id="weekly-task-heading"
                className="text-fluid-h1 font-serif font-semibold tracking-tight text-ink"
              >
                My Task the Whole Week
              </h2>

              <button
                type="button"
                onClick={handleCloseTasks}
                aria-label="Hide weekly tasks"
                className="mt-3 inline-flex cursor-pointer items-center gap-1 rounded-full border border-rio-red/30 bg-sea-salt-light px-3.5 py-1 text-[11px] font-semibold text-rio-red transition-colors hover:bg-rio-red hover:text-sea-salt sm:absolute sm:top-2 sm:right-0 sm:mt-0"
              >
                <X className="h-3.5 w-3.5" />
                <span>Hide</span>
              </button>

              {/* Monday - Friday Pill Selector */}
              <div
                role="tablist"
                aria-label="Select weekday"
                className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:mt-6 sm:gap-3"
              >
                {WEEKDAYS.map((day) => {
                  const isActive = selectedDay === day
                  const hasBadge = Boolean(currentWeekData.days[day].statusBadge)
                  return (
                    <button
                      key={day}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectDay(day)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-200 sm:px-6 sm:py-2 sm:text-sm ${
                        isActive
                          ? 'bg-rio-red text-sea-salt shadow-[0_6px_16px_rgba(138,34,50,0.28)]'
                          : hasBadge
                            ? 'border border-rio-red/25 bg-lotus/55 text-ink-muted hover:bg-lotus'
                            : 'border border-rio-red/40 bg-lotus text-ink hover:bg-lotus-soft'
                      }`}
                    >
                      {day}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Rounded Weekly Tasks Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="mt-6 rounded-[24px] border border-rio-red/40 bg-sea-salt p-5 shadow-[0_10px_34px_rgba(138,34,50,0.06)] sm:mt-8 sm:rounded-[28px] sm:p-9 lg:p-12"
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                {/* Left Column: Activities Bullet List */}
                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <PillBadge>Week {selectedWeek} Tasks</PillBadge>
                    <span className="inline-flex items-center gap-1 rounded-full border border-rio-red/25 bg-sea-salt-light px-3 py-1 text-[11px] font-semibold text-ink-muted">
                      <Calendar className="h-3 w-3 text-rio-red" />
                      {currentDayLog.date}
                    </span>
                  </div>

                  <h3 className="text-fluid-h2 mt-4 font-sans font-medium text-ink sm:mt-5">
                    My Activities
                    <br />
                    this{' '}
                    <span className="font-bold text-rio-red">{selectedDay}</span>
                  </h3>

                  <div className="mt-3.5 h-1.5 w-20 rounded-full bg-rio-red sm:mt-4 sm:w-24" />

                  {currentDayLog.location && (
                    <p className="mt-4 inline-flex items-start gap-1.5 text-xs font-semibold text-rio-red/85">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{currentDayLog.location}</span>
                    </p>
                  )}

                  {currentDayLog.statusBadge && (
                    <div className="mt-4">
                      <span className="inline-flex items-center rounded-full bg-rio-red px-3.5 py-1 text-xs font-bold text-sea-salt">
                        {currentDayLog.statusBadge}
                      </span>
                    </div>
                  )}

                  <AnimatePresence mode="wait">
                    <motion.ul
                      key={`${selectedWeek}-${selectedDay}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="text-fluid-body mt-5 list-disc space-y-2.5 pl-5 text-ink-muted sm:space-y-3"
                    >
                      {currentDayLog.activities.map((activity, idx) => (
                        <li key={idx} className="marker:text-rio-red">
                          {activity}
                        </li>
                      ))}
                    </motion.ul>
                  </AnimatePresence>
                </div>

                {/* Right Column: Interactive Stacked Photo Deck */}
                <div className="flex flex-col items-center justify-center lg:col-span-6">
                  <div className="relative flex w-full max-w-[360px] items-center justify-center py-6 sm:max-w-[395px] sm:py-8">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-6 inset-y-3 rotate-12 rounded-[32px] border border-rio-red/12"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-6 inset-y-3 -rotate-12 rounded-[32px] border border-rio-red/12"
                    />

                    <div className="relative aspect-[5/4] w-[min(74vw,290px)] -translate-x-2 sm:w-[320px] sm:-translate-x-2.5">
                      {stackOffsets.map((offset) => {
                        const idx = (photoIndex + offset) % photos.length
                        const photo = photos[idx]
                        const isFront = offset === 0

                        return (
                          <motion.div
                            key={`${selectedWeek}-${selectedDay}-${idx}`}
                            onClick={isFront ? handleNextPhoto : undefined}
                            initial={false}
                            animate={{
                              x: offset * 9,
                              y: -offset * 7,
                              scale: 1 - offset * 0.025,
                              zIndex: 3 - offset,
                            }}
                            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                            className={`absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-rio-red/45 bg-[#dcd8d8] text-center shadow-sm ${
                              isFront && photos.length > 1
                                ? 'cursor-pointer transition-shadow hover:shadow-md'
                                : isFront
                                  ? 'shadow-md'
                                  : 'pointer-events-none'
                            }`}
                          >
                            {photo.imageUrl ? (
                              <div className="relative h-full w-full">
                                <img
                                  src={photo.imageUrl}
                                  alt={photo.caption}
                                  className="h-full w-full object-cover"
                                />
                                <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-ink/80 via-ink/35 to-transparent px-3 pt-8 pb-2.5 text-left sm:px-3.5 sm:pb-3">
                                  <p className="text-[11px] font-semibold text-white sm:text-xs">
                                    {photo.caption}
                                  </p>
                                </div>
                              </div>
                            ) : (
                              <div className="flex flex-col items-center justify-center p-4 sm:p-5">
                                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sea-salt/85 text-rio-red/75 sm:h-11 sm:w-11">
                                  <ImageIcon className="h-5 w-5" />
                                </span>
                                <p className="mt-2.5 text-xs font-bold text-ink sm:text-sm">
                                  {photo.caption}
                                </p>
                                <p className="mt-1 text-[11px] text-ink-muted">
                                  Week {selectedWeek} · {currentDayLog.date}
                                </p>
                              </div>
                            )}
                          </motion.div>
                        )
                      })}
                    </div>
                  </div>

                  {photos.length > 1 ? (
                    <div className="mt-2 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handlePrevPhoto}
                        aria-label="Previous photo"
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-rio-red/35 bg-sea-salt-light text-rio-red transition-colors hover:bg-rio-red hover:text-sea-salt"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>

                      <div className="flex items-center gap-1.5">
                        {photos.map((_, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setPhotoIndex(idx)}
                            aria-label={`View photo ${idx + 1}`}
                            className={`h-2 cursor-pointer rounded-full transition-all ${
                              idx === photoIndex
                                ? 'w-5 bg-rio-red'
                                : 'w-2 bg-lotus hover:bg-rio-red/60'
                            }`}
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={handleNextPhoto}
                        aria-label="Next photo"
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-rio-red/35 bg-sea-salt-light text-rio-red transition-colors hover:bg-rio-red hover:text-sea-salt"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <p className="mt-2 text-center text-xs font-medium text-ink-muted">
                      {photos[0]?.caption}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  )
}
