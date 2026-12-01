import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { friendName, home } from '../data/content'
import { Icon } from '../components/Icon'
import SectionHeading from '../components/SectionHeading'
import { fadeUp, stagger } from '../lib/motion'

const tones = {
  blush: 'bg-blush/75 hover:bg-blush',
  peach: 'bg-peach/85 hover:bg-peach',
  sage: 'bg-sage/85 hover:bg-sage',
  butter: 'bg-butter/85 hover:bg-butter',
}

export default function Home() {
  const heroRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.to('.gsap-float', {
        y: -16,
        rotation: 5,
        duration: 3.4,
        ease: 'sine.inOut',
        stagger: 0.35,
        repeat: -1,
        yoyo: true,
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <div>
      <section
        ref={heroRef}
        className="relative overflow-hidden rounded-[2.5rem] border border-white/80 bg-shell/75 px-6 py-10 shadow-soft backdrop-blur-xl sm:px-9 md:px-12 md:py-14"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -left-16 -top-16 h-52 w-52 rounded-full bg-blush/60 blur-3xl" />
          <div className="absolute -bottom-20 right-2 h-60 w-60 rounded-full bg-peach/55 blur-3xl" />
          <span className="gsap-float absolute bottom-10 left-8 text-rose/50">
            <Icon name="flower" size={30} />
          </span>
          <span className="gsap-float absolute bottom-24 right-10 hidden text-butter sm:block">
            <Icon name="star" size={24} />
          </span>
        </div>

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr]">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="text-balance font-display text-4xl font-bold leading-[1.04] text-cocoa sm:text-5xl md:text-6xl"
            >
              {home.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-cocoa-soft sm:text-base"
            >
              {home.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <Link
                to="/kechirim"
                className="group inline-flex items-center gap-2 rounded-full border border-white bg-white/75 px-6 py-3.5 text-sm font-extrabold text-cocoa shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:bg-blush-soft active:scale-95"
              >
                Смотреть страницы
                <Icon
                  name="arrow-right"
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:mr-0">
            <motion.div
              initial={{ opacity: 0, y: 24, rotate: -7 }}
              animate={{ opacity: 1, y: 0, rotate: -3 }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-[2rem] border border-white bg-gradient-to-br from-blush-soft via-shell to-peach p-6 shadow-card sm:p-7"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/80 text-rose-deep shadow-sm">
                <Icon name="flower" size={24} />
              </div>

              <p className="mt-5 font-display text-xl font-semibold leading-snug text-cocoa sm:text-2xl">
                “{home.quote}”
              </p>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/80 pt-4">
                <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-cocoa-soft">
                  для {friendName}
                </span>
                <span className="flex items-center gap-1 text-rose-deep">
                  <Icon name="star" size={14} />
                  <Icon name="star" size={14} />
                  <Icon name="star" size={14} />
                </span>
              </div>
            </motion.div>

            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="absolute -bottom-4 -left-3 rounded-2xl border border-white bg-shell px-4 py-2 text-xs font-extrabold text-cocoa-soft shadow-soft animate-floaty"
            >
              <span className="text-rose-deep">∞</span> тепла
            </motion.span>
          </div>
        </div>
      </section>

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="mt-5 grid grid-cols-3 gap-3 md:gap-4"
      >
        {home.stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={fadeUp}
            className="rounded-[1.75rem] border border-white/80 bg-shell/70 px-3 py-5 text-center shadow-soft backdrop-blur"
          >
            <span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-blush-soft text-rose-deep">
              <Icon name={stat.icon} size={18} />
            </span>
            <p className="mt-2 font-display text-2xl font-bold text-cocoa sm:text-3xl">
              {stat.value}
            </p>
            <p className="mt-0.5 text-[11px] font-extrabold leading-tight text-cocoa-soft sm:text-xs">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-12">
        <SectionHeading
          eyebrow="Страницы"
          title="С чего начнем?"
          description="Каждая страница — отдельное чувство. Начните с любой."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-5 grid grid-cols-2 gap-3 sm:gap-4"
        >
          {home.cards.map((card) => (
            <motion.div key={card.to} variants={fadeUp} className="min-w-0">
              <Link
                to={card.to}
                className={`group flex h-full min-w-0 flex-col rounded-[1.5rem] border border-white/70 p-4 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card active:scale-[0.99] sm:rounded-[2rem] sm:p-6 ${
                  tones[card.tone]
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white/70 text-cocoa shadow-sm transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 sm:h-12 sm:w-12">
                    <Icon name={card.icon} size={20} className="sm:hidden" />
                    <Icon name={card.icon} size={23} className="hidden sm:block" />
                  </span>
                  <span className="min-w-0 truncate rounded-full bg-white/60 px-2 py-1 text-[9px] font-extrabold uppercase tracking-[0.12em] text-cocoa-soft sm:px-3 sm:text-[10px] sm:tracking-[0.16em]">
                    {card.label}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-base font-bold leading-tight text-cocoa sm:mt-5 sm:text-xl">
                  {card.title}
                </h3>
                <p className="mt-1.5 flex-1 break-words text-[12px] leading-relaxed text-cocoa-soft sm:mt-2 sm:text-sm">
                  {card.text}
                </p>

                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-cocoa sm:mt-5 sm:gap-2 sm:text-sm">
                  Открыть
                  <Icon
                    name="arrow-right"
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1 sm:h-[17px] sm:w-[17px]"
                  />
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <section className="mt-12 overflow-hidden rounded-[2.5rem] border border-white/80 bg-gradient-to-br from-blush/80 via-shell to-sage/70 p-1.5 shadow-soft">
        <div className="rounded-[2.1rem] bg-shell/65 px-6 py-10 text-center backdrop-blur md:px-12">
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-rose-deep text-white shadow-glow"
          >
            <Icon name="flower" size={26} />
          </motion.div>

          <h2 className="mx-auto mt-5 max-w-xl text-balance font-display text-2xl font-bold text-cocoa sm:text-3xl">
            {home.qadrTitle}
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-cocoa-soft sm:text-base">
            {home.qadrText}
          </p>
        </div>
      </section>
    </div>
  )
}
