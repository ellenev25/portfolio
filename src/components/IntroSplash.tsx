import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

interface IntroSplashProps {
  onComplete: () => void
}

const LINE_1_PREFIX = 'Hi, I am '
const LINE_1_NAME = 'Velen'
const LINE_1_FULL = `${LINE_1_PREFIX}${LINE_1_NAME}`
const LINE_2_FULL = 'Welcome to my portfolio!'

export function IntroSplash({ onComplete }: IntroSplashProps) {
  const [line1Count, setLine1Count] = useState(0)
  const [line2Count, setLine2Count] = useState(0)
  const [phase, setPhase] = useState<'typing-1' | 'pause' | 'typing-2' | 'done'>('typing-1')

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>

    if (phase === 'typing-1') {
      if (line1Count < LINE_1_FULL.length) {
        timer = setTimeout(() => {
          setLine1Count((c) => c + 1)
        }, 72)
      } else {
        timer = setTimeout(() => {
          setPhase('pause')
        }, 320)
      }
    } else if (phase === 'pause') {
      timer = setTimeout(() => {
        setPhase('typing-2')
      }, 220)
    } else if (phase === 'typing-2') {
      if (line2Count < LINE_2_FULL.length) {
        timer = setTimeout(() => {
          setLine2Count((c) => c + 1)
        }, 56)
      } else {
        timer = setTimeout(() => {
          setPhase('done')
        }, 900)
      }
    } else if (phase === 'done') {
      onComplete()
    }

    return () => clearTimeout(timer)
  }, [phase, line1Count, line2Count, onComplete])

  const visiblePrefix = LINE_1_PREFIX.slice(0, Math.min(line1Count, LINE_1_PREFIX.length))
  const visibleName =
    line1Count > LINE_1_PREFIX.length
      ? LINE_1_NAME.slice(0, line1Count - LINE_1_PREFIX.length)
      : ''
  const visibleLine2 = LINE_2_FULL.slice(0, line2Count)

  const showCursorOnLine1 = phase === 'typing-1' || phase === 'pause'
  const showCursorOnLine2 = phase === 'typing-2' || phase === 'done'

  return (
    <motion.div
      key="intro-splash"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        y: -24,
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-40 flex min-h-[100svh] flex-col items-center justify-center bg-sea-salt px-5 pt-20 sm:px-8 sm:pt-24"
    >
      {/* Subtle decorative warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-lotus/35 blur-3xl sm:h-80 sm:w-80" />
        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-lotus/30 blur-3xl sm:h-80 sm:w-80" />
      </div>

      <div className="relative z-10 flex max-w-3xl flex-col items-center text-center">
        {/* Line 1: Hi, I am Velen */}
        <h1 className="text-fluid-display min-h-[1.35em] font-sans font-medium tracking-tight text-ink">
          <span>{visiblePrefix}</span>
          <span className="font-bold text-rio-red">{visibleName}</span>
          {showCursorOnLine1 && (
            <motion.span
              aria-hidden="true"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.75, repeat: Infinity, ease: 'linear' }}
              className="ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.1em] rounded-full bg-rio-red"
            />
          )}
        </h1>

        {/* Line 2: Welcome to my portfolio! */}
        <p className="text-fluid-intro-sub mt-4 min-h-[1.5em] font-sans font-normal tracking-tight text-ink/90 sm:mt-7">
          <span>{visibleLine2}</span>
          {showCursorOnLine2 && (
            <motion.span
              aria-hidden="true"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.75, repeat: Infinity, ease: 'linear' }}
              className="ml-1 inline-block h-[0.86em] w-[3px] translate-y-[0.1em] rounded-full bg-rio-red"
            />
          )}
        </p>
      </div>

      {/* Unobtrusive skip control */}
      <motion.button
        type="button"
        onClick={onComplete}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        whileHover={{ opacity: 1, x: 2 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        className="group absolute right-5 bottom-6 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-rio-red/25 bg-sea-salt-light/85 px-4 py-2 text-xs font-semibold text-rio-red backdrop-blur-xs transition-colors hover:border-rio-red/60 hover:bg-lotus/40 sm:right-10 sm:bottom-10"
      >
        Skip intro
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </motion.button>
    </motion.div>
  )
}
