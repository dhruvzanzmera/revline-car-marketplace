import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Eye, Target } from 'lucide-react'
import { Link } from '../components/common/Link'
import { formatPrice } from '../utils/format'
import CountUp from '../components/common/CountUp'
import CarImage from '../components/common/CarImage'
import PageHeader from '../components/common/PageHeader'
import Reveal from '../components/common/Reveal'
import { staggerContainer, staggerItem } from '../utils/motion'
import SectionHeading from '../components/common/SectionHeading'
import CTASection from '../components/home/CTASection'
import { FEATURES, STATS } from '../data/content'
import useSEO from '../hooks/useSEO'
import { cars } from '../utils/cars'

const MILESTONES = [
  { year: '2019', text: 'Started as a single inspection centre in Ahmedabad.' },
  { year: '2021', text: 'Launched the online marketplace and doorstep test drives.' },
  { year: '2023', text: 'Crossed 10,000 cars sold with partner dealers across Gujarat.' },
  { year: '2025', text: 'Introduced instant financing and end-to-end RC transfer.' },
]

export default function About() {
  useSEO({
    title: 'About Us',
    description: 'Revline is a transparent marketplace for certified pre-owned cars in Gujarat — 200-point inspections, verified odometers and fair, benchmarked prices since 2019.',
  })
  // Showcase the priciest listing, plus two of the newest.
  const hero = [...cars].sort((x, y) => y.price - x.price)[0]
  const side = [...cars].filter((c) => c.id !== hero.id).sort((x, y) => y.year - x.year).slice(0, 2)

  return (
    <>
      <PageHeader
        eyebrow="About Revline"
        title="We’re making used cars feel new again"
        subtitle="Revline is a marketplace built on one simple idea: buying or selling a pre-owned car should be transparent, fair and genuinely enjoyable."
        crumbs={[{ label: 'About Us' }]}
      />

      {/* Intro */}
      <section className="py-20 sm:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow"><span className="h-px w-6 bg-current" />Our story</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Born from a bad used-car experience</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-slate-600">
              <p>
                Our founders bought a “single-owner, low-mileage” hatchback that turned out to be neither. That frustration became Revline — a
                marketplace where every listing is inspected, every odometer is verified and every price is benchmarked.
              </p>
              <p>
                Today we work with hundreds of trusted dealers and thousands of individual owners across Gujarat, helping families find the right car
                and helping sellers get the value they deserve.
              </p>
            </div>
            <Link to="/cars" className="btn-dark mt-8">Explore our cars <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
          <Reveal y={40} className="relative">
            <div className="pointer-events-none absolute -inset-3 -z-10 rounded-[2rem] sm:-inset-6 sm:rounded-[2.5rem] bg-gradient-to-br from-electric-100/70 via-white to-slate-100" />
            <ShowcaseCard car={hero} large />
            <div className="mt-4 grid grid-cols-2 gap-4">
              {side.map((car) => (
                <ShowcaseCard key={car.id} car={car} />
              ))}
            </div>
            <div className="absolute -top-5 left-6 flex items-center gap-3 rounded-2xl bg-navy-900 px-4 py-3 text-white shadow-2xl ring-1 ring-white/10">
              <span className="font-display text-2xl leading-none font-bold">2019</span>
              <span className="text-xs leading-tight text-slate-300">Founded in<br />Ahmedabad</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="pb-20 sm:pb-24">
        <div className="container-page">
          <Reveal className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-slate-200 shadow-card lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="bg-white px-6 py-10 text-center">
                <p className="font-display text-4xl font-bold text-navy-900 sm:text-5xl">
                  <CountUp to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm font-medium text-slate-500">{s.label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Purpose" title="Mission & vision" align="center" />
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { icon: Target, title: 'Our mission', text: 'To bring complete transparency to every used-car transaction — honest inspections, fair prices and paperwork that just works — so people can buy and sell with total confidence.' },
              { icon: Eye, title: 'Our vision', text: 'To become India’s most trusted destination for pre-owned cars, where choosing a used car is as reassuring as walking into a new-car showroom.' },
            ].map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.1} className={`relative overflow-hidden rounded-3xl p-8 sm:p-10 ${i === 0 ? 'bg-navy-900 text-white' : 'bg-gradient-to-br from-electric-500 to-electric-700 text-white'}`}>
                <div className="pointer-events-none absolute -right-10 -bottom-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20"><Icon className="h-6 w-6" /></span>
                <h3 className="mt-6 text-2xl font-bold text-white">{title}</h3>
                <p className="mt-3 leading-relaxed text-white/80">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Why choose us" title="What makes our marketplace different" subtitle="Standards we hold every listing to — no exceptions." />
          <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <motion.div key={title} variants={staggerItem} className="card group p-6 transition hover:-translate-y-1 hover:shadow-card-hover">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-electric-50 text-electric-500 transition group-hover:bg-electric-500 group-hover:text-white"><Icon className="h-6 w-6" /></span>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Milestones */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Journey" title="Milestones along the way" align="center" />
          <div className="relative mx-auto max-w-4xl">
            <div className="absolute top-0 bottom-0 left-4 w-px bg-gradient-to-b from-electric-500 via-electric-200 to-transparent md:left-1/2" />
            {MILESTONES.map((m, i) => (
              <Reveal key={m.year} delay={i * 0.05} className={`relative mb-8 flex pl-12 md:w-1/2 md:pl-0 ${i % 2 ? 'md:ml-auto md:pl-12' : 'md:pr-12 md:text-right'}`}>
                <span className={`absolute top-5 left-4 h-3 w-3 -translate-x-1/2 rounded-full bg-electric-500 ring-4 ring-electric-100 ${i % 2 ? 'md:left-0' : 'md:right-0 md:left-auto md:translate-x-1/2'}`} />
                <div className="card w-full p-6">
                  <p className="font-display text-2xl font-bold text-electric-500">{m.year}</p>
                  <p className="mt-1 text-slate-600">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-20 sm:pt-24">
        <CTASection />
      </div>
    </>
  )
}

function ShowcaseCard({ car, large = false }) {
  return (
    <Link
      to={`/cars/${car.id}`}
      className="group block rounded-3xl border border-slate-200/80 bg-white p-2 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-electric-200 hover:shadow-card-hover"
    >
      <CarImage
        src={car.image}
        alt={car.name}
        label={car.name}
        className="aspect-[16/10] rounded-2xl"
        imgClassName="transition-transform duration-700 group-hover:scale-105"
      />
      <div className={`flex items-center justify-between gap-3 ${large ? 'px-3 pt-4 pb-2' : 'px-2 pt-3 pb-1'}`}>
        <div className="min-w-0">
          <p className={`truncate font-display font-semibold text-navy-900 ${large ? 'text-lg' : 'text-sm'}`}>{car.name}</p>
          <p className="truncate text-xs text-slate-500">{car.year} · {car.city}</p>
        </div>
        {large ? (
          <span className="shrink-0 rounded-xl bg-electric-50 px-3 py-1.5 font-display text-sm font-bold text-electric-600">{formatPrice(car.price)}</span>
        ) : (
          <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:text-electric-500" />
        )}
      </div>
    </Link>
  )
}
