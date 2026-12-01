import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { navItems } from '../data/content'
import { Icon } from './Icon'

export default function BottomNav() {
  const { pathname } = useLocation()

  return (
    <nav
      className="fixed inset-x-0 bottom-3 z-50 px-4 md:hidden"
      aria-label="Мобильное меню"
    >
      <div className="mx-auto flex w-full max-w-sm items-center gap-1 rounded-full border border-white/80 bg-shell/90 p-1.5 shadow-card backdrop-blur-xl">
        {navItems.map((item) => {
          const active = pathname === item.to

          return (
            <Link
              key={item.to}
              to={item.to}
              aria-label={item.label}
              aria-current={active ? 'page' : undefined}
              title={item.label}
              className={`relative flex h-12 flex-1 items-center justify-center rounded-full transition-colors duration-200 ${
                active
                  ? 'text-rose-deep'
                  : 'text-cocoa-soft hover:bg-blush-soft hover:text-cocoa'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="bottom-nav-active"
                  className="absolute inset-0 rounded-full bg-blush"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                />
              )}

              <motion.span
                className="relative z-10 grid place-items-center"
                whileTap={{ scale: 0.84 }}
                animate={active ? { y: -1 } : { y: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              >
                <Icon name={item.icon} size={21} />
              </motion.span>

              <span className="sr-only">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
