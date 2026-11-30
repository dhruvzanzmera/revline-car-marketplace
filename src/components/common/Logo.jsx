import { Link } from './Link'

export default function Logo({ light = false, onClick }) {
  return (
    <Link to="/" onClick={onClick} className="group flex items-center gap-2.5" aria-label="Revline home">
      <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-electric-400 to-electric-700 shadow-glow transition-transform duration-300 group-hover:rotate-[-6deg]">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 19V5h7a4 4 0 0 1 0 8H5" />
          <path d="m12 13 6 6" />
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
