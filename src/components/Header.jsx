import { Link, NavLink, useLocation } from 'react-router-dom'
import { home, navItems, pageVoices } from '../data/content'
import { Icon } from './Icon'
import VoiceButton from './VoiceButton'

function Brand({ compact = false }) {
  return (
    <Link
      to="/"
      aria-label="Главная"
      className="group flex items-center gap-3 rounded-full"
    >
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-blush to-peach text-rose-deep shadow-sm transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 md:h-11 md:w-11">
        <Icon name="flower" size={21} />
      </span>

      {!compact && (
        <span className="leading-tight">
          <span className="block font-display text-xl font-bold text-cocoa">
            Для тебя
          </span>
          <span className="block text-[10px] font-extrabold uppercase tracking-[0.2em] text-cocoa-soft/75">
            уголок дружбы
          </span>
        </span>
      )}
    </Link>
  )
}

export default function Header() {
  const { pathname } = useLocation()
  const current = navItems.find((item) => item.to === pathname) ?? navItems[0]
  const voiceText = pageVoices[pathname] ?? home.voice

  return (
    <header className="sticky top-3 z-40 px-4">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex items-center justify-between rounded-full border border-white/80 bg-shell/85 px-3 py-2 shadow-soft backdrop-blur-xl md:hidden">
          <Brand compact />

          <div className="flex items-center gap-2">
            <span
              className="grid h-9 w-9 place-items-center rounded-full bg-blush-soft text-rose-deep"
              aria-hidden="true"
            >
              <Icon name={current.icon} size={17} />
            </span>
            <VoiceButton
              text={voiceText}
              label="Слушать страницу"
              variant="soft"
              size="sm"
              iconOnly
            />
          </div>
        </div>

        <div className="hidden items-center gap-4 rounded-full border border-white/80 bg-shell/85 px-4 py-2.5 shadow-soft backdrop-blur-xl md:flex">
          <Brand />

          <nav
            className="mx-auto flex items-center gap-1"
            aria-label="Основное меню"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                aria-label={item.label}
                title={item.label}
                className={({ isActive }) =>
                  `grid h-10 w-10 place-items-center rounded-full transition-colors duration-200 ${
                    isActive
                      ? 'bg-blush text-cocoa shadow-sm'
                      : 'text-cocoa-soft hover:bg-blush-soft hover:text-cocoa'
                  }`
                }
              >
                <Icon name={item.icon} size={19} />
              </NavLink>
            ))}
          </nav>

          <VoiceButton
            text={voiceText}
            label="Слушать страницу"
            variant="soft"
            size="sm"
            iconOnly
            className="shrink-0"
          />
        </div>
      </div>
    </header>
  )
}
