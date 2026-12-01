import { motion } from 'framer-motion'
import { memories } from '../data/content'
import { Icon } from '../components/Icon'
import PageIntro from '../components/PageIntro'
import SectionHeading from '../components/SectionHeading'
import { fadeUp, stagger } from '../lib/motion'

export default function Memories() {
  return (
    <div>
      <PageIntro
        eyebrow={memories.eyebrow}
        title={memories.title}
        subtitle={memories.subtitle}
        icon="star"
      />

      <div className="mt-12">
        <SectionHeading
          eyebrow={memories.likesEyebrow}
          title={memories.likesTitle}
          description={memories.likesDescription}
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-5 grid grid-cols-2 gap-3 sm:gap-4"
        >
          {memories.likes.map((item, index) => (
            <motion.article
              key={item.title}
              variants={fadeUp}
              className={`group flex min-w-0 flex-col items-start gap-3 rounded-[1.5rem] border border-white/80 p-4 shadow-soft backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:flex-row sm:gap-4 sm:rounded-[1.85rem] sm:p-5 ${
                index % 2 === 0 ? 'bg-blush/45' : 'bg-peach/50'
              }`}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white/75 text-rose-deep shadow-sm transition-transform duration-300 group-hover:-rotate-6 sm:h-12 sm:w-12">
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
      </div>

      <div className="mt-12">
        <SectionHeading
          eyebrow={memories.dislikesEyebrow}
          title={memories.dislikesTitle}
          description={memories.dislikesDescription}
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4"
        >
          {memories.dislikes.map((item) => (
            <motion.article
              key={item.title}
              variants={fadeUp}
              className="group min-w-0 rounded-[1.5rem] border border-white/80 bg-shell/70 p-4 shadow-soft backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-card last:col-span-2 md:rounded-[1.75rem] md:p-5 md:last:col-span-1"
            >
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-cream-deep text-cocoa-soft transition-transform duration-300 group-hover:rotate-6 md:h-11 md:w-11">
                <Icon name={item.icon} size={19} />
              </span>
              <h3 className="mt-3 break-words font-display text-base font-bold leading-tight text-cocoa md:mt-4 md:text-lg">
                {item.title}
              </h3>
              <p className="mt-1.5 break-words text-xs leading-relaxed text-cocoa-soft md:mt-2 md:text-sm">
                {item.text}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <div className="mt-12">
        <SectionHeading
          eyebrow={memories.momentsEyebrow}
          title={memories.momentsTitle}
          description={memories.momentsDescription}
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
        >
          {memories.moments.map((moment) => (
            <motion.article
              key={moment.step}
              variants={fadeUp}
              className="relative min-w-0 overflow-hidden rounded-[1.5rem] border border-white/80 bg-gradient-to-br from-shell to-blush-soft/80 p-4 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:p-5 md:rounded-[1.75rem]"
            >
              <span className="font-display text-2xl font-bold text-rose/70 sm:text-3xl">
                {moment.step}
              </span>
              <h3 className="mt-1.5 break-words font-display text-base font-bold leading-tight text-cocoa sm:mt-2 sm:text-lg">
                {moment.title}
              </h3>
              <p className="mt-1.5 break-words text-xs leading-relaxed text-cocoa-soft sm:mt-2 sm:text-sm">
                {moment.text}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <div className="mt-12">
        <SectionHeading
          eyebrow={memories.valuesEyebrow}
          title={memories.valuesTitle}
          description={memories.valuesDescription}
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3"
        >
          {memories.values.map((value) => (
            <motion.div
              key={value.title}
              variants={fadeUp}
              className="flex min-w-0 items-center gap-2.5 rounded-[1.25rem] border border-white/80 bg-sage/45 px-3 py-3 shadow-soft backdrop-blur transition-colors duration-200 hover:bg-sage/70 last:col-span-2 sm:gap-3 sm:rounded-[1.5rem] sm:px-4 sm:py-4 sm:last:col-span-1"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/80 text-sage-deep sm:h-10 sm:w-10">
                <Icon name={value.icon} size={17} />
              </span>
              <div className="min-w-0">
                <p className="break-words font-display text-sm font-bold leading-tight text-cocoa sm:text-base">
                  {value.title}
                </p>
                <p className="break-words text-[11px] font-semibold leading-snug text-cocoa-soft sm:text-xs">
                  {value.text}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mt-10 overflow-hidden rounded-[2.5rem] border border-white/80 bg-gradient-to-br from-butter/80 via-shell to-peach/70 p-1.5 shadow-soft"
      >
        <div className="rounded-[2.1rem] bg-shell/65 px-6 py-9 backdrop-blur md:px-10">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-rose-deep text-white shadow-glow">
              <Icon name="star" size={22} />
            </span>
            <p className="max-w-xl text-pretty text-sm font-semibold leading-relaxed text-cocoa sm:text-base">
              {memories.final}
            </p>
          </div>
        </div>
      </motion.section>
    </div>
  )
}
