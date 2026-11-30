import { ArrowRight, Search } from 'lucide-react'
import { Link } from '../common/Link'
import Reveal from '../common/Reveal'

export default function CTASection() {
  return (
    <section className="pb-20 sm:pb-24">
      <div className="container-page">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-navy-900 px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-electric-500/40 blur-[100px]" />
          <div className="pointer-events-none absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-electric-400/30 blur-[100px]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.08)_1px,transparent_0)] bg-[size:24px_24px]" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold text-white sm:text-5xl">Ready for your next drive?</h2>
            <p className="mt-4 text-lg text-slate-300">
              Browse inspected cars today — or list yours and reach thousands of genuine buyers this week.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/cars" className="btn-primary !px-7 !py-3.5 text-base"><Search className="h-5 w-5" /> Browse cars</Link>
              <Link to="/sell-car" className="btn-ghost-light !px-7 !py-3.5 text-base">Sell your car <ArrowRight className="h-5 w-5" /></Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
