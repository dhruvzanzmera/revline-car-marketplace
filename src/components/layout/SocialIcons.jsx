const ICONS = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </>
  ),
  Facebook: <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H7v3.5h2V21h3.5v-8.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" />,
  YouTube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10 9.5 5 2.5-5 2.5z" fill="currentColor" />
    </>
  ),
  X: <path d="M4 4l16 16M20 4 4 20" />,
}

export default function SocialIcons({ className = '' }) {
  return (
    <div className={`flex gap-2 ${className}`}>
      {Object.entries(ICONS).map(([name, paths]) => (
        <a
          key={name}
          href="#"
          onClick={(e) => e.preventDefault()}
          aria-label={name}
          title={`${name} (coming soon)`}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-slate-300 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-electric-500 hover:text-white"
        >
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {paths}
          </svg>
        </a>
      ))}
    </div>
  )
}
