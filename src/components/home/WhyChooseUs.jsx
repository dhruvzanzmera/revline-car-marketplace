import { motion } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'
import { FEATURES } from '../../data/content'
import { cars } from '../../utils/cars'
import CarImage from '../common/CarImage'
import Reveal from '../common/Reveal'
import { staggerContainer, staggerItem } from '../../utils/motion'
import SectionHeading from '../common/SectionHeading'


export default function WhyChooseUs() {
  const showcase = cars.find((c) => c.brand === 'BMW') ?? cars[0]
  const secondary = cars.find((c) => c.brand === 'Kia') ?? cars[1]

  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 sm:py-28">
      <div className="pointer-events-none absolute -top-32 -right-32 h-[30rem] w-[30rem] rounded-full bg-electric-500/20 blur-[140px]" />
      <div className="container-page relative grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            light
            eyebrow="Why Revline"
            title="Used cars, without the usual worries"
            subtitle="We built the marketplace we wished existed: transparent, inspected and on your side from search to keys."
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <motion.div
                key={title}
                variants={staggerItem}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-electric-400/40 hover:bg-white/[0.06]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-electric-500/15 text-electric-300 ring-1 ring-electric-400/30 transition group-hover:bg-electric-500 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-white">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <Reveal className="relative hidden lg:block" y={40}>
          <div className="relative ml-auto w-[88%]">
            <CarImage src={showcase.image} alt={showcase.name} label={showcase.name} className="aspect-[4/3] rounded-3xl ring-1 ring-white/10" />
            <div className="absolute -bottom-10 -left-16 w-[55%] rounded-2xl bg-white p-2 shadow-2xl">
              <CarImage src={secondary.image} alt={secondary.name} label={secondary.name} className="aspect-[16/10] rounded-xl" />
              <div className="flex items-center justify-between px-2 pt-3 pb-1">
                <span className="text-sm font-bold text-navy-900">{secondary.name}</span>
                <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-600">
                  <ShieldCheck className="h-3 w-3" /> Inspected
                </span>
              </div>
            </div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 -right-4 rounded-2xl bg-navy-800/90 px-5 py-4 text-white shadow-2xl ring-1 ring-white/15 backdrop-blur-xl"
            >
              <p className="font-display text-3xl font-bold">4.9<span className="text-lg text-slate-300">/5</span></p>
              <p className="text-xs text-slate-300">from 3,200+ buyer reviews</p>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
