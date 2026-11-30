import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left', action, light = false }) {
  const centered = align === 'center'
  return (
    <Reveal
      className={`mb-10 flex flex-col gap-4 md:mb-12 ${centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'}`}
    >
      <div className={centered ? 'max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && (
          <span className={`eyebrow ${light ? 'text-electric-300' : ''}`}>
            <span className="h-px w-6 bg-current" />
            {eyebrow}
          </span>
        )}
        <h2 className={`mt-3 text-3xl font-bold sm:text-4xl ${light ? 'text-white' : ''}`}>{title}</h2>
        {subtitle && <p className={`mt-3 text-base leading-relaxed ${light ? 'text-slate-300' : 'text-slate-500'}`}>{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  )
}
