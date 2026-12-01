export default function SectionHeading({
  eyebrow,
  title,
  description,
  className = '',
}) {
  return (
    <div
      className={`flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between ${className}`}
    >
      <div>
        {eyebrow && (
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-rose-deep">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-1 font-display text-2xl font-bold text-cocoa sm:text-3xl">
          {title}
        </h2>
      </div>

      {description && (
        <p className="max-w-md text-sm leading-relaxed text-cocoa-soft sm:text-right">
          {description}
        </p>
      )}
    </div>
  )
}
