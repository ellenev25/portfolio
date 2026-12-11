import { motion } from 'motion/react'
import { MessageSquareHeart, Compass, CheckCheck } from 'lucide-react'
import { ContactSection } from '../components/ContactSection'
import { PillBadge } from '../components/PillBadge'

const COLLAB_STEPS = [
  {
    icon: MessageSquareHeart,
    step: '01',
    title: 'Say Hello & Share Goals',
    description:
      'Tell me what you are building — whether it is a web system, brand design, QA audit, or a team project needing clear PM structure.',
  },
  {
    icon: Compass,
    step: '02',
    title: 'Plan & Prototype',
    description:
      'We map milestones, wireframes, and deliverables so everyone knows what comes next with zero guesswork.',
  },
  {
    icon: CheckCheck,
    step: '03',
    title: 'Build, Test & Ship',
    description:
      'Iterative design, clean implementation, and structured quality checks until every detail feels right.',
  },
]

export function ContactPage() {
  return (
    <div className="bg-sea-salt pt-20 pb-14 sm:pt-28 sm:pb-16 lg:pt-32">
      <ContactSection />

      {/* Collaboration Process */}
      <section className="mx-auto max-w-5xl px-4 pb-8 sm:px-6 sm:pb-12">
        <div className="rounded-[24px] border border-rio-red/35 bg-sea-salt-light p-5 sm:rounded-[28px] sm:p-8 lg:p-10">
          <PillBadge>Collaboration Flow</PillBadge>
          <h2 className="text-fluid-h2 mt-4 font-serif font-bold text-ink">
            How we can work together
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-6 md:grid-cols-3">
            {COLLAB_STEPS.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="rounded-2xl border border-rio-red/25 bg-sea-salt p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-rio-red text-sea-salt">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-serif text-2xl font-bold text-rio-red/40">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-base font-bold text-ink sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="text-fluid-small mt-2 text-ink-muted">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
