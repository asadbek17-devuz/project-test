import { motion } from 'framer-motion'
import { Icon } from './Icon'

export default function PageIntro({
  eyebrow,
  title,
  subtitle,
  icon = 'sparkles',
  children,
}) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-[2.25rem] border border-white/80 bg-shell/75 px-6 py-10 shadow-soft backdrop-blur-xl sm:px-8 md:px-10 md:py-12"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-14 -top-16 h-48 w-48 rounded-full bg-blush/55 blur-2xl" />
        <div className="absolute -bottom-20 right-0 h-56 w-56 rounded-full bg-peach/50 blur-3xl" />
        <span className="absolute right-6 top-6 text-rose/50 animate-floaty md:right-10 md:top-9">
          <Icon name={icon} size={44} />
        </span>
        <span className="absolute bottom-8 right-16 hidden text-sage-deep/35 animate-breathe sm:block">
          <Icon name="sparkles" size={26} />
        </span>
      </div>

      <div className="relative z-10 max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-white bg-white/70 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-cocoa-soft shadow-sm">
          <Icon name={icon} size={14} className="text-rose-deep" />
          {eyebrow}
        </span>

        <h1 className="mt-4 text-balance font-display text-3xl font-bold leading-[1.08] text-cocoa sm:text-4xl md:text-[2.9rem]">
          {title}
        </h1>

        <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-cocoa-soft sm:text-base">
          {subtitle}
        </p>

        {children && <div className="mt-6">{children}</div>}
      </div>
    </motion.header>
  )
}
