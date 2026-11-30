import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { Link } from './Link'

/** Dark banner used at the top of inner pages. */
export default function PageHeader({ eyebrow, title, subtitle, crumbs = [], children }) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pt-28 pb-14 text-white sm:pt-32 sm:pb-16">
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-electric-500/30 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-12rem] left-[-8%] h-[22rem] w-[22rem] rounded-full bg-electric-700/30 blur-[120px]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="container-page relative">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-slate-400">
            <Link to="/" className="hover:text-white">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5" />
                {c.to ? <Link to={c.to} className="hover:text-white">{c.label}</Link> : <span className="text-slate-200">{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
          {eyebrow && <span className="eyebrow text-electric-300"><span className="h-px w-6 bg-current" />{eyebrow}</span>}
          <h1 className="mt-3 max-w-3xl text-4xl font-bold text-white sm:text-5xl">{title}</h1>
          {subtitle && <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{subtitle}</p>}
        </motion.div>
        {children}
      </div>
    </section>
  )
}
