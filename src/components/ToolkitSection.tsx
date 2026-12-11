import { motion } from 'motion/react'
import { TOOLKIT_BANDS } from '../data/portfolioData'
import { PillBadge } from './PillBadge'
import { ToolIcon } from './ToolIcons'

export function ToolkitSection() {
  return (
    <section aria-labelledby="toolkit-heading" className="py-12 sm:py-20 lg:py-24">
      <div className="mb-8 flex justify-center px-4 sm:mb-10 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45 }}
        >
          <PillBadge
            variant="outline"
            className="px-7 py-2 text-sm font-bold text-ink sm:px-9 sm:text-base"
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
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: bandIdx * 0.05 }}
              className={`w-full px-4 py-8 sm:px-6 sm:py-10 lg:py-11 ${
                isRioRed ? 'bg-rio-red text-sea-salt' : 'bg-lotus text-rio-red'
              }`}
            >
              <div className="mx-auto max-w-5xl text-center">
                <h3
                  className={`font-sans text-sm font-bold tracking-wide sm:text-base lg:text-lg ${
                    isRioRed ? 'text-sea-salt-light' : 'text-rio-red'
                  }`}
                >
                  {band.title}
                </h3>

                {/* Symmetrical 4x2 grid on phones, sleek single centered row on sm+ */}
                <div className="mx-auto mt-5 grid max-w-[320px] grid-cols-4 place-items-center gap-3 sm:mt-6 sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-4 md:gap-6">
                  {band.items.map((tool, toolIdx) => (
                    <motion.div
                      key={tool.name}
                      initial={{ opacity: 0, scale: 0.88 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: toolIdx * 0.03,
                      }}
                      whileHover={{ y: -5, scale: 1.08 }}
                      title={`${tool.name} — ${tool.category}`}
                      className="group relative flex flex-col items-center"
                    >
                      <div
                        className={`flex h-13 w-13 items-center justify-center rounded-xl border shadow-xs transition-all duration-200 group-hover:shadow-md sm:h-15 sm:w-15 md:h-16 md:w-16 ${
                          isRioRed
                            ? 'border-white/30 bg-[#fbf7f4] group-hover:bg-white'
                            : 'border-rio-red/18 bg-[#fbf7f4] group-hover:bg-white'
                        }`}
                      >
                        <ToolIcon
                          name={tool.name}
                          className="h-6 w-6 transition-transform duration-200 group-hover:scale-110 sm:h-7 sm:w-7 md:h-8 md:w-8"
                        />
                        <span className="sr-only">{tool.name}</span>
                      </div>

                      {/* Subtle mobile label underneath; desktop hover pill tooltip */}
                      <span
                        className={`mt-1.5 text-[10px] font-semibold sm:hidden ${
                          isRioRed ? 'text-lotus/95' : 'text-rio-red/90'
                        }`}
                      >
                        {tool.name}
                      </span>

                      <span
                        className={`pointer-events-none absolute -bottom-8 z-20 hidden rounded-full px-3 py-0.5 text-[10px] font-bold whitespace-nowrap opacity-0 shadow-sm transition-all duration-200 group-hover:opacity-100 sm:inline-block ${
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
