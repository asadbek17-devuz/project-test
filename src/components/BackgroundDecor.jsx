import { Icon } from './Icon'

export default function BackgroundDecor() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute -left-24 top-20 h-64 w-64 rounded-full bg-blush/45 blur-3xl" />
      <div className="absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-peach/40 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-sage/35 blur-3xl" />

      <span className="absolute left-[6%] top-1/2 hidden text-blush lg:block">
        <Icon name="flower" size={46} />
      </span>
      <span className="absolute right-[7%] top-24 hidden text-peach lg:block">
        <Icon name="sparkles" size={36} />
      </span>
      <span className="absolute bottom-24 right-[12%] hidden text-sage lg:block">
        <Icon name="leaf" size={40} />
      </span>
    </div>
  )
}
