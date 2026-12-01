import { Link } from 'react-router-dom'
import { friendName, navItems } from '../data/content'
import { Icon } from './Icon'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="relative z-10 mx-auto mt-14 w-full max-w-6xl px-4 pb-28 md:pb-10">
      <div className="rounded-[2rem] border border-white/80 bg-shell/75 px-6 py-8 shadow-soft backdrop-blur-xl md:px-10">
        <div className="text-center md:text-left">
          <p className="font-display text-xl font-bold text-cocoa md:text-2xl">
            Хорошая подруга — это редкость. Ты — именно такая.
          </p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-cocoa-soft">
            Сделано для {friendName}, просто так, от души 🙂
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2 border-t border-blush/70 pt-6 md:justify-start">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-label={item.label}
              title={item.label}
              className="grid h-9 w-9 place-items-center rounded-full text-cocoa-soft transition-colors duration-200 hover:bg-blush-soft hover:text-cocoa"
            >
              <Icon name={item.icon} size={17} />
            </Link>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-blush/70 pt-5 text-xs font-bold text-cocoa-soft sm:flex-row">
          <span>© {year} Для тебя · создано с теплом</span>
          <span className="inline-flex items-center gap-1.5">
            <Icon name="sparkles" size={14} className="text-rose-deep" />
            для {friendName}
          </span>
        </div>
      </div>
    </footer>
  )
}
