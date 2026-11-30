import { AnimatePresence, motion } from 'framer-motion'
import { CalendarCheck, Camera, CarFront, IndianRupee, KeyRound, Search } from 'lucide-react'
import { useState } from 'react'
import { Link } from '../common/Link'
import SectionHeading from '../common/SectionHeading'

const FLOWS = {
  buy: {
    label: 'Buying a car',
    cta: { to: '/cars', label: 'Start browsing' },
    steps: [
      { icon: Search, title: 'Search & compare', text: 'Filter by budget, brand, kilometres and more. Every listing shows real photos and full specs.' },
      { icon: CalendarCheck, title: 'Book a test drive', text: 'Contact the seller or WhatsApp in a tap. Test drive at the dealership or at your doorstep.' },
      { icon: KeyRound, title: 'Drive it home', text: 'Pay securely, we handle the RC transfer and paperwork. The keys are yours.' },
    ],
  },
  sell: {
    label: 'Selling a car',
    cta: { to: '/sell-car', label: 'List your car' },
    steps: [
      { icon: Camera, title: 'List in 5 minutes', text: 'Add your car’s details and a few photos. Our team reviews and publishes it the same day.' },
      { icon: CarFront, title: 'Meet genuine buyers', text: 'Verified buyers contact you directly. No spam calls, no lowball middlemen.' },
      { icon: IndianRupee, title: 'Get paid instantly', text: 'Agree on a price, receive payment and we take care of the ownership transfer.' },
    ],
  },
}

export default function HowItWorks() {
  const [mode, setMode] = useState('buy')
  const flow = FLOWS[mode]

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading eyebrow="How it works" title="Three steps. Zero stress." align="center" />

        <div className="mb-12 flex justify-center">
          <div className="relative inline-flex rounded-2xl bg-slate-100 p-1.5" role="tablist">
            {Object.entries(FLOWS).map(([key, f]) => (
              <button
                key={key}
                role="tab"
                aria-selected={mode === key}
                onClick={() => setMode(key)}
                className={`relative z-10 rounded-xl px-6 py-2.5 text-sm font-semibold transition-colors ${mode === key ? 'text-white' : 'text-slate-600 hover:text-navy-900'}`}
              >
                {mode === key && (
                  <motion.span layoutId="hiw-pill" className="absolute inset-0 -z-10 rounded-xl bg-navy-900 shadow-lg" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                )}
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="relative grid gap-6 md:grid-cols-3"
          >
            <div className="absolute top-12 right-[16%] left-[16%] hidden h-px border-t-2 border-dashed border-electric-200 md:block" />
            {flow.steps.map(({ icon: Icon, title, text }, i) => (
              <div key={title} className="relative flex flex-col items-center text-center">
                <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-3xl bg-white shadow-card ring-1 ring-slate-200/80">
                  <Icon className="h-9 w-9 text-electric-500" strokeWidth={1.6} />
                  <span className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-electric-500 font-display text-sm font-bold text-white ring-4 ring-white">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold">{title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-500">{text}</p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 text-center">
          <Link to={flow.cta.to} className="btn-dark">{flow.cta.label}</Link>
        </div>
      </div>
    </section>
  )
}
