import { Link } from './Link'

export default function Logo({ light = false, onClick }) {
  return (
    <Link to="/" onClick={onClick} className="group flex items-center gap-2.5" aria-label="Revline home">
      <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-electric-500 shadow-glow transition-transform duration-300 group-hover:rotate-[-6deg]">
        <svg viewBox="0 0 24 24" className="h-8 w-8 text-white" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 15.6v-4.3c0-.7.3-1.4.8-1.9l2.1-2.4a2.7 2.7 0 0 1 2-.9h5.1c.9 0 1.7.4 2.3 1.1l2.3 2.7 3.2.8c.9.2 1.5 1 1.5 1.9v2.2c0 .7-.6 1.3-1.3 1.3h-.7c-.2-1.5-1.4-2.6-2.9-2.6s-2.7 1.1-2.9 2.6h-3.2c-.2-1.5-1.4-2.6-2.9-2.6s-2.7 1.1-2.9 2.6h-.7c-.7 0-1.3-.6-1.3-1.3Z" />
          <circle cx="7.5" cy="15.6" r="2" />
          <circle cx="17.9" cy="15.6" r="2" />
        </svg>
      </span>
      <span className="leading-none">
        <span className={`block font-display text-xl font-bold tracking-tight ${light ? 'text-white' : 'text-navy-900'}`}>
          Revline<span className="text-electric-500">.</span>
        </span>
        <span className={`mt-0.5 block text-[10px] font-semibold tracking-[0.2em] uppercase ${light ? 'text-slate-400' : 'text-slate-400'}`}>
          Certified Pre-Owned
        </span>
      </span>
    </Link>
  )
}
