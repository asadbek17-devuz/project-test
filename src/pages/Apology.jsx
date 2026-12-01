import { motion } from 'framer-motion'
import { apology, friendName } from '../data/content'
import { Icon } from '../components/Icon'
import PageIntro from '../components/PageIntro'
import SectionHeading from '../components/SectionHeading'
import { fadeUp, stagger } from '../lib/motion'

export default function Apology() {
  return (
    <div>
      <PageIntro
        eyebrow={apology.eyebrow}
        title={apology.title}
        subtitle={apology.subtitle}
        icon="leaf"
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4"
      >
        {apology.cards.map((card) => (
          <motion.article
            key={card.title}
            variants={fadeUp}
            className="group min-w-0 rounded-[1.5rem] border border-white/80 bg-shell/75 p-4 shadow-soft backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-card last:col-span-2 md:rounded-[1.75rem] md:p-5 md:last:col-span-1"
          >
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-blush-soft text-rose-deep transition-transform duration-300 group-hover:-rotate-6 md:h-11 md:w-11">
              <Icon name={card.icon} size={19} />
            </span>
            <h3 className="mt-3 break-words font-display text-base font-bold leading-tight text-cocoa md:mt-4 md:text-lg">
              {card.title}
            </h3>
            <p className="mt-1.5 break-words text-xs leading-relaxed text-cocoa-soft md:mt-2 md:text-sm">
              {card.text}
            </p>
          </motion.article>
        ))}
      </motion.div>

      <div className="mt-12">
        <SectionHeading
          eyebrow="Открытое письмо"
          title="Я решил написать"
          description="Некоторые слова легче написать, чем сказать."
        />

        <div className="mt-5 grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-[2rem] border border-white/80 bg-shell/75 p-6 shadow-soft backdrop-blur md:p-8"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-blush/80 text-rose-deep">
                <Icon name="chat" size={19} />
              </span>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-cocoa-soft/80">
                  Письмо
                </p>
                <p className="font-display text-lg font-bold text-cocoa">
                  {friendName}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {apology.letter.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[15px] leading-relaxed text-cocoa-soft"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <p className="mt-6 font-display text-lg font-semibold text-rose-deep">
              — я
            </p>
          </motion.article>

          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-br from-butter/80 via-shell to-blush/70 p-6 shadow-soft md:p-8"
          >
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/50 blur-2xl"
              aria-hidden="true"
            />

            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/80 text-rose-deep shadow-sm animate-breathe">
              <Icon name="flower" size={23} />
            </span>

            <h3 className="mt-5 font-display text-2xl font-bold text-cocoa">
              {apology.promiseTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-cocoa-soft">
              {apology.promise}
            </p>
          </motion.aside>
        </div>
      </div>
    </div>
  )
}
