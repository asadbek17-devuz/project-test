import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { complimentPage } from '../data/content'
import { Icon } from '../components/Icon'
import PageIntro from '../components/PageIntro'
import SectionHeading from '../components/SectionHeading'
import { useVoice } from '../hooks/useVoice'
import { fadeUp, stagger } from '../lib/motion'

export default function Compliments() {
  const { speak } = useVoice()
  const [index, setIndex] = useState(0)
  const current = complimentPage.compliments[index]

  const pickRandom = () => {
    const total = complimentPage.compliments.length
    let next = Math.floor(Math.random() * total)

    if (next === index) next = (next + 1) % total

    setIndex(next)
    speak(complimentPage.compliments[next].text)
  }

  return (
    <div>
      <PageIntro
        eyebrow={complimentPage.eyebrow}
        title={complimentPage.title}
        subtitle={complimentPage.subtitle}
        icon="sparkles"
      />

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="relative mt-5 overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-br from-butter/85 via-shell to-blush/65 p-6 shadow-soft md:p-8"
      >
        <span
          className="pointer-events-none absolute -right-8 -top-10 h-40 w-40 rounded-full bg-white/50 blur-2xl"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute right-6 top-4 font-display text-7xl leading-none text-white/70"
          aria-hidden="true"
        >
          “
        </span>

        <p className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-cocoa-soft shadow-sm">
          <Icon name="sparkles" size={14} className="text-rose-deep" />
          Комплимент дня
        </p>

        <div className="relative mt-4 min-h-[5.5rem] sm:min-h-[4.5rem]">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl font-display text-2xl font-semibold leading-snug text-cocoa sm:text-3xl"
            >
              {current.text}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <motion.button
            type="button"
            onClick={pickRandom}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 rounded-full bg-rose-deep px-5 py-3 text-sm font-extrabold text-white shadow-glow transition-colors duration-200 hover:bg-[#b5526a]"
          >
            <motion.span
              animate={{ rotate: [0, 12, -8, 0] }}
              transition={{ duration: 0.6 }}
            >
              <Icon name="sparkles" size={18} />
            </motion.span>
            {complimentPage.randomTitle}
          </motion.button>
        </div>
      </motion.section>

      <div className="mt-12">
        <SectionHeading
          eyebrow="Список"
          title="Каждый — отдельная причина"
          description="Каждый комплимент написан с причиной."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3"
        >
          {complimentPage.compliments.map((item, itemIndex) => (
            <motion.article
              key={item.text}
              variants={fadeUp}
              className={`group flex min-w-0 flex-col rounded-[1.5rem] border border-white/80 p-4 shadow-soft backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:p-5 md:rounded-[1.75rem] ${
                itemIndex % 3 === 0
                  ? 'bg-blush/45'
                  : itemIndex % 3 === 1
                    ? 'bg-peach/50'
                    : 'bg-sage/50'
              }`}
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/75 text-rose-deep shadow-sm transition-transform duration-300 group-hover:-rotate-6 sm:h-11 sm:w-11 sm:rounded-2xl">
                <Icon name={item.icon} size={18} className="sm:hidden" />
                <Icon name={item.icon} size={20} className="hidden sm:block" />
              </span>

              <p className="mt-3 break-words text-[13px] font-semibold leading-relaxed text-cocoa sm:mt-4 sm:text-[15px]">
                {item.text}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <section className="mt-10 flex items-center gap-3 rounded-[2rem] border border-white/80 bg-shell/70 px-6 py-8 text-center shadow-soft backdrop-blur sm:text-left">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-blush text-rose-deep">
          <Icon name="sparkles" size={22} />
        </span>
        <p className="mx-auto max-w-xl font-display text-lg font-semibold leading-snug text-cocoa sm:mx-0 sm:text-xl">
          Каждое из этих слов полностью о тебе.
        </p>
      </section>
    </div>
  )
}
