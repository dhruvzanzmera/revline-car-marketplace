import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useEffect, useState } from 'react'
import { TESTIMONIALS } from '../../data/content'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'
import StarRating from '../common/StarRating'

const initials = (name) => name.split(' ').map((p) => p[0]).join('')

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const t = TESTIMONIALS[index]
  const go = (dir) => setIndex((i) => (i + dir + TESTIMONIALS.length) % TESTIMONIALS.length)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), 6000)
    return () => clearInterval(id)
  }, [paused])

  return (
    <section className="py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading eyebrow="Testimonials" title="Loved by buyers and sellers" align="center" />
        <Reveal className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div
            className="card relative overflow-hidden p-8 sm:p-12"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <Quote className="absolute top-8 right-8 h-20 w-20 text-electric-50" strokeWidth={1.2} />
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                <StarRating value={t.rating} />
                <blockquote className="mt-6 font-display text-xl leading-relaxed font-medium text-navy-900 sm:text-2xl">“{t.quote}”</blockquote>
                <div className="mt-8 flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-electric-400 to-electric-700 font-display font-bold text-white">
                    {initials(t.name)}
                  </span>
                  <div>
                    <p className="font-bold text-navy-900">{t.name}</p>
                    <p className="text-sm text-slate-500">{t.role} · {t.city}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="relative mt-10 flex items-center justify-between">
              <div className="flex gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    aria-label={`Show testimonial ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${i === index ? 'w-8 bg-electric-500' : 'w-2 bg-slate-200 hover:bg-slate-300'}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button onClick={() => go(-1)} aria-label="Previous testimonial" className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 transition hover:border-electric-500 hover:text-electric-600"><ChevronLeft className="h-4 w-4" /></button>
                <button onClick={() => go(1)} aria-label="Next testimonial" className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 transition hover:border-electric-500 hover:text-electric-600"><ChevronRight className="h-4 w-4" /></button>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-2xl bg-gradient-to-br from-electric-500 to-electric-700 p-8 text-white shadow-glow sm:p-10">
            <div>
              <p className="font-display text-6xl font-bold">4.9</p>
              <StarRating value={5} className="mt-2 h-5 w-5" />
              <p className="mt-3 text-electric-100">Average rating from 3,200+ verified buyers and sellers.</p>
            </div>
            <div className="space-y-3">
              {[['Inspection accuracy', 98], ['Paperwork support', 96], ['Value for money', 94]].map(([label, pct]) => (
                <div key={label}>
                  <div className="mb-1.5 flex justify-between text-sm"><span className="text-electric-100">{label}</span><span className="font-bold">{pct}%</span></div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/20">
                    <motion.div className="h-full rounded-full bg-white" initial={{ width: 0 }} whileInView={{ width: `${pct}%` }} viewport={{ once: true }} transition={{ duration: 1.2, ease: 'easeOut' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
