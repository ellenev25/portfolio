import { motion } from 'motion/react'
import { TOOLKIT_BANDS } from '../data/portfolioData'
import { PillBadge } from './PillBadge'
import { ToolIcon } from './ToolIcons'

export function ToolkitSection() {
  return (
    <section aria-labelledby="toolkit-heading" className="py-16 sm:py-24">
      <div className="mb-10 flex justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45 }}
        >
          <PillBadge
            variant="outline"
            className="px-9 py-2 text-sm font-bold text-ink sm:text-base"
          >
            <span id="toolkit-heading">My toolkit!</span>
          </PillBadge>
        </motion.div>
      </div>

      {/* 4 alternating full-width color bands matching Image 3 */}
      <div className="w-full overflow-hidden">
        {TOOLKIT_BANDS.map((band, bandIdx) => {
          const isRioRed = band.theme === 'rio-red'
          return (
            <motion.div
              key={band.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: bandIdx * 0.06 }}
              className={`w-full px-6 py-9 sm:py-11 ${
                isRioRed ? 'bg-rio-red text-sea-salt' : 'bg-lotus text-rio-red'
              }`}
            >
              <div className="mx-auto max-w-5xl text-center">
                <h3
                  className={`font-sans text-base font-bold tracking-wide sm:text-lg ${
                    isRioRed ? 'text-sea-salt-light' : 'text-rio-red'
                  }`}
                >
                  {band.title}
                </h3>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5 sm:gap-5 md:gap-6">
                  {band.items.map((tool, toolIdx) => (
                    <motion.div
                      key={tool.name}
                      initial={{ opacity: 0, scale: 0.88 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: toolIdx * 0.035,
                      }}
                      whileHover={{ y: -5, scale: 1.08 }}
                      title={`${tool.name} — ${tool.category}`}
                      className="group relative flex flex-col items-center"
                    >
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-xl border shadow-xs transition-all duration-200 group-hover:shadow-md sm:h-16 sm:w-16 ${
                          isRioRed
                            ? 'border-white/30 bg-[#fbf7f4] group-hover:bg-white'
                            : 'border-rio-red/18 bg-[#fbf7f4] group-hover:bg-white'
                        }`}
                      >
                        <ToolIcon
                          name={tool.name}
                          className="h-7 w-7 transition-transform duration-200 group-hover:scale-110 sm:h-8 sm:w-8"
                        />
                        <span className="sr-only">{tool.name}</span>
                      </div>

                      {/* Tooltip on hover showing Tool Name + Category */}
                      <span
                        className={`pointer-events-none absolute -bottom-8 z-20 rounded-full px-3 py-0.5 text-[10px] font-bold whitespace-nowrap opacity-0 shadow-sm transition-all duration-200 group-hover:opacity-100 ${
                          isRioRed
                            ? 'bg-sea-salt text-rio-red'
                            : 'bg-rio-red text-sea-salt'
                        }`}
                      >
                        {tool.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
