import { motion } from 'framer-motion'
import { friendName, gratitude } from '../data/content'
import { Icon } from '../components/Icon'
import PageIntro from '../components/PageIntro'
import SectionHeading from '../components/SectionHeading'
import { fadeUp, stagger } from '../lib/motion'

export default function Gratitude() {
  return (
    <div>
      <PageIntro
        eyebrow={gratitude.eyebrow}
        title={gratitude.title}
        subtitle={gratitude.subtitle}
        icon="gift"
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="mt-5 grid grid-cols-2 gap-3 sm:gap-4"
      >
        {gratitude.items.map((item, index) => (
          <motion.article
            key={item.title}
            variants={fadeUp}
            className="group flex min-w-0 flex-col gap-3 rounded-[1.5rem] border border-white/80 bg-shell/75 p-4 shadow-soft backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:flex-row sm:gap-4 sm:rounded-[1.85rem] sm:p-5"
          >
            <span
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl text-cocoa shadow-sm transition-transform duration-300 group-hover:-rotate-6 sm:h-12 sm:w-12 ${
                index % 2 === 0 ? 'bg-blush' : 'bg-sage/80'
              }`}
            >
              <Icon name={item.icon} size={20} />
            </span>

            <div className="min-w-0">
              <h3 className="break-words font-display text-base font-bold leading-tight text-cocoa sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-1.5 break-words text-xs leading-relaxed text-cocoa-soft sm:text-sm">
                {item.text}
              </p>
            </div>
          </motion.article>
        ))}
      </motion.div>

      <div className="mt-12">
        <SectionHeading
          eyebrow="Признательность"
          title={gratitude.letterTitle}
          description="Важны не громкие слова, а искренние."
        />

        <div className="mt-5 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-[2rem] border border-white/80 bg-gradient-to-br from-peach/70 via-shell to-blush/55 p-6 shadow-soft md:p-8"
          >
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/80 text-rose-deep shadow-sm">
              <Icon name="gift" size={23} />
            </span>

            <div className="mt-5 space-y-4">
              {gratitude.letter.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[15px] leading-relaxed text-cocoa-soft"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-[2rem] border border-white/80 bg-shell/75 p-6 shadow-soft backdrop-blur md:p-8"
          >
            <h3 className="font-display text-xl font-bold text-cocoa">
              {gratitude.reasonsTitle}
            </h3>

            <ul className="mt-4 space-y-3">
              {gratitude.reasons.map((reason) => (
                <li key={reason} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sage text-sage-deep">
                    <Icon name="check" size={14} strokeWidth={2.4} />
                  </span>
                  <span className="text-sm leading-relaxed text-cocoa-soft">
                    {reason}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl bg-blush-soft px-4 py-3 text-sm font-semibold text-cocoa-soft">
              Каждая причина заслуживает отдельного слова. Поэтому и есть эта страница.
            </div>
          </motion.article>
        </div>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mt-10 overflow-hidden rounded-[2.5rem] border border-white/80 bg-gradient-to-br from-sage/80 via-shell to-blush/60 p-1.5 shadow-soft"
      >
        <div className="rounded-[2.1rem] bg-shell/65 px-6 py-9 text-center backdrop-blur md:px-12">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-rose-deep text-white shadow-glow animate-breathe">
            <Icon name="gift" size={26} />
          </span>

          <h2 className="mx-auto mt-5 max-w-xl text-balance font-display text-2xl font-bold text-cocoa sm:text-3xl">
            Спасибо, {friendName}. Я благодарен за то, что ты есть.
          </h2>
        </div>
      </motion.section>
    </div>
  )
}
