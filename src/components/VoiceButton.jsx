import { motion } from 'framer-motion'
import { Icon, SoundWave } from './Icon'
import { useVoice } from '../hooks/useVoice'

const variants = {
  primary: 'bg-rose-deep text-white shadow-glow hover:bg-[#b5526a]',
  soft: 'border border-white/90 bg-white/75 text-cocoa shadow-sm backdrop-blur hover:bg-blush-soft',
  blush: 'bg-blush text-cocoa hover:bg-[#ffcbd4]',
  ghost: 'text-cocoa-soft hover:bg-blush-soft hover:text-cocoa',
}

const sizes = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3.5 text-sm md:text-base',
}

const iconSizes = {
  sm: 'h-9 w-9 p-0',
  md: 'h-11 w-11 p-0',
  lg: 'h-12 w-12 p-0',
}

export default function VoiceButton({
  text,
  label = 'Слушать',
  variant = 'primary',
  size = 'md',
  iconOnly = false,
  className = '',
}) {
  const { speak, stop, speaking, supported } = useVoice()

  const handleClick = () => {
    if (speaking) {
      stop()
      return
    }
    speak(text)
  }

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      disabled={!supported}
      aria-pressed={speaking}
      aria-label={iconOnly ? label : undefined}
      title={supported ? label : 'Ваш браузер не поддерживает озвучивание'}
      whileHover={supported ? { y: -2, scale: 1.02 } : undefined}
      whileTap={supported ? { scale: 0.96 } : undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-extrabold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-55 ${
        variants[variant]
      } ${iconOnly ? iconSizes[size] : sizes[size]} ${className}`}
    >
      <motion.span
        className="grid shrink-0 place-items-center"
        animate={speaking ? { scale: [1, 1.16, 1] } : { scale: 1 }}
        transition={
          speaking
            ? { duration: 1, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.2 }
        }
      >
        <Icon name="volume" size={iconOnly ? 19 : size === 'sm' ? 16 : 18} />
      </motion.span>

      {!iconOnly && <span>{speaking ? 'Говорит...' : label}</span>}

      {!iconOnly && (
        <span className={speaking ? 'opacity-100' : 'opacity-0'}>
          <SoundWave active={speaking} />
        </span>
      )}
    </motion.button>
  )
}
