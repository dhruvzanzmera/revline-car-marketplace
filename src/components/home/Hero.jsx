import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight, Fuel, Gauge, MapPin, Search, Settings2, ShieldCheck, Star, Tag, Wallet } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TESTIMONIALS } from '../../data/content'
import { BRANDS, BUDGETS, cars, CITIES, getCarById } from '../../utils/cars'
import { resolveImage } from '../../utils/carImage'
import { estimateEmi, formatKmShort, formatPrice } from '../../utils/format'
import { Link } from '../common/Link'

/*
 * Listings shown on the hero "stage". Their photos have plain white studio
 * backgrounds, which `mix-blend-mode: multiply` melts into the spotlight so the
 * cars appear to float. Car details still come from cars.json.
 */
const SHOWCASE_IDS = [10, 6, 9, 8]
const SHOWCASE = SHOWCASE_IDS.map(getCarById).filter(Boolean)

const EASE = [0.22, 1, 0.36, 1]
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE },
})

const QUICK = [
  { label: 'Under ₹5 Lakh', to: '/cars?budget=u5' },
  { label: 'Automatic', to: '/cars?transmission=Automatic' },
  { label: 'Diesel', to: '/cars?fuel=Diesel' },
  { label: '1st Owner', to: '/cars?owner=1st%20Owner' },
]

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-50 pt-28 pb-16 sm:pt-32 lg:flex lg:min-h-[min(100svh,860px)] lg:items-center lg:pb-20">
      {/* Backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(10,26,63,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,26,63,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_60%_40%,black,transparent)]" />
      <div className="pointer-events-none absolute -top-40 -right-40 -z-10 h-[36rem] w-[36rem] rounded-full bg-electric-200/50 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 -left-40 -z-10 h-[24rem] w-[24rem] rounded-full bg-electric-100/60 blur-[120px]" />

      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        <HeroCopy />
        <HeroStage />
      </div>
    </section>
  )
}

function HeroCopy() {
  return (
    <div className="relative z-10">
      <motion.div {...fadeUp(0.05)} className="inline-flex items-center gap-2 rounded-full border border-electric-100 bg-white py-1.5 pr-4 pl-1.5 text-sm font-medium text-slate-600 shadow-sm">
        <span className="flex items-center gap-1 rounded-full bg-electric-500 px-2.5 py-0.5 text-xs font-bold text-white">
          <ShieldCheck className="h-3.5 w-3.5" /> Inspected
        </span>
        {cars.length} certified cars live across Gujarat
      </motion.div>

      <motion.h1 {...fadeUp(0.12)} className="mt-6 text-[2.6rem] leading-[1.04] font-bold sm:text-6xl xl:text-[4.5rem]">
        Find Your Perfect{' '}
        <span className="relative inline-block">
          <span className="relative z-10 bg-gradient-to-r from-electric-500 to-electric-700 bg-clip-text text-transparent">Pre-Owned</span>
          <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true" className="absolute -bottom-1 left-0 h-3 w-full text-electric-300 sm:h-4">
            <motion.path
              d="M2 14 C 80 4, 200 2, 298 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
            />
          </svg>
        </span>{' '}
        Car
      </motion.h1>

      <motion.p {...fadeUp(0.2)} className="mt-6 max-w-xl text-lg leading-relaxed text-slate-500">
        Inspected, honestly priced and backed by verified paperwork. Browse Gujarat’s most transparent used-car marketplace.
      </motion.p>

      <motion.div {...fadeUp(0.28)}>
        <HeroSearch />
      </motion.div>

      <motion.div {...fadeUp(0.36)} className="mt-5 flex flex-wrap items-center gap-2 text-sm">
        <span className="mr-1 text-slate-400">Popular:</span>
        {QUICK.map((q) => (
          <Link
            key={q.label}
            to={q.to}
            className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-medium text-slate-600 transition hover:-translate-y-0.5 hover:border-electric-300 hover:text-electric-600"
          >
            {q.label}
          </Link>
        ))}
      </motion.div>

      <motion.div {...fadeUp(0.44)} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {TESTIMONIALS.slice(0, 3).map((t, i) => (
              <span
                key={t.name}
                className={`flex h-10 w-10 items-center justify-center rounded-full font-display text-[11px] font-bold text-white ring-[3px] ring-white ${
                  ['bg-navy-800', 'bg-electric-500', 'bg-electric-700', 'bg-navy-600'][i % 4]
                }`}
              >
                {t.name.split(' ').map((p) => p[0]).join('')}
              </span>
            ))}
          </div>
          <div>
            <p className="flex items-center gap-1 text-sm font-bold text-navy-900">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> 4.9 rating
            </p>
            <p className="text-xs text-slate-500">from 3,200+ happy buyers</p>
          </div>
        </div>
        <div className="hidden h-10 w-px bg-slate-200 sm:block" />
        <div>
          <p className="font-display text-xl font-bold text-navy-900">12,500+</p>
          <p className="text-xs text-slate-500">cars sold since 2019</p>
        </div>
      </motion.div>
    </div>
  )
}

function HeroSearch() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ brand: '', budget: '', location: '' })
  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    Object.entries(form).forEach(([k, v]) => v && params.set(k, v))
    const qs = params.toString()
    navigate(qs ? `/cars?${qs}` : '/cars', { viewTransition: true })
  }

  return (
    <form
      onSubmit={submit}
      className="mt-9 grid gap-1 rounded-3xl border border-slate-200/80 bg-white p-2 shadow-[0_24px_60px_-24px_rgba(10,26,63,0.25)] sm:grid-cols-3 xl:grid-cols-[1fr_1fr_1fr_auto]"
    >
      <SearchSelect icon={Tag} label="Brand" value={form.brand} onChange={update('brand')}>
        <option value="">Any brand</option>
        {BRANDS.map((b) => <option key={b} value={b}>{b}</option>)}
      </SearchSelect>
      <SearchSelect icon={Wallet} label="Budget" value={form.budget} onChange={update('budget')}>
        <option value="">Any budget</option>
        {BUDGETS.map((b) => <option key={b.id} value={b.id}>{b.label}</option>)}
      </SearchSelect>
      <SearchSelect icon={MapPin} label="Location" value={form.location} onChange={update('location')}>
        <option value="">All cities</option>
        {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
      </SearchSelect>
      <button type="submit" className="btn-primary !rounded-2xl !px-6 !py-4 text-base sm:col-span-3 xl:col-span-1">
        <Search className="h-5 w-5" /> Search
      </button>
    </form>
  )
}

function SearchSelect({ icon: Icon, label, children, ...props }) {
  return (
    <label className="group relative flex min-w-0 cursor-pointer flex-col justify-center rounded-2xl px-4 py-3 transition hover:bg-slate-50 focus-within:bg-slate-50 sm:[&:not(:first-child)]:before:absolute sm:[&:not(:first-child)]:before:top-1/4 sm:[&:not(:first-child)]:before:left-0 sm:[&:not(:first-child)]:before:h-1/2 sm:[&:not(:first-child)]:before:w-px sm:[&:not(:first-child)]:before:bg-slate-200">
      <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
        <Icon className="h-3.5 w-3.5 text-electric-500" /> {label}
      </span>
      <select {...props} className="mt-1 w-full cursor-pointer appearance-none truncate bg-transparent text-[15px] font-semibold text-navy-900 focus:outline-none">
        {children}
      </select>
    </label>
  )
}

function HeroStage() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const car = SHOWCASE[index]
  const go = useCallback((dir) => setIndex((i) => (i + dir + SHOWCASE.length) % SHOWCASE.length), [])

  useEffect(() => {
    if (paused || SHOWCASE.length < 2) return
    const id = setInterval(() => go(1), 5000)
    return () => clearInterval(id)
  }, [paused, go])

  if (!car) return null

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Stage: everything the car blends against lives in this one stacking context. */}
      <div className="relative mx-auto aspect-[6/5] w-full max-w-[680px]">
        <div className="absolute top-1/2 left-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_50%_60%,#ffffff_0%,#f3f6ff_40%,#dfe8ff_68%,#cddcff_100%)] shadow-[inset_0_-30px_60px_-30px_rgba(47,107,255,0.25)]" />
        <div className="absolute top-1/2 left-1/2 aspect-square w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-electric-200/60" />
        <div className="absolute top-1/2 left-1/2 aspect-square w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-electric-300/40" />

        {/* Brand watermark */}
        <AnimatePresence mode="wait">
          <motion.p
            key={car.brand}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="absolute inset-x-0 top-[17%] text-center font-display text-[clamp(4rem,11vw,9rem)] leading-none font-extrabold tracking-tight text-electric-100/80 uppercase select-none"
            aria-hidden="true"
          >
            {car.brand.split(' ')[0]}
          </motion.p>
        </AnimatePresence>

        {/* Floor shadow */}
        <div className="absolute bottom-[22%] left-1/2 h-10 w-[70%] -translate-x-1/2 rounded-[100%] bg-navy-900/30 blur-2xl" />

        <AnimatePresence mode="wait">
          <motion.img
            key={car.id}
            src={resolveImage(car.image)}
            alt={car.name}
            initial={{ opacity: 0, x: 90 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -90 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="absolute left-[-2%] top-[27%] h-[54%] w-[104%] max-w-none object-contain mix-blend-multiply"
          />
        </AnimatePresence>
      </div>

      {/* Price chip */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`price-${car.id}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="absolute top-[4%] right-0 rounded-2xl border border-white bg-white/85 px-4 py-3 shadow-[0_16px_40px_-16px_rgba(10,26,63,0.35)] backdrop-blur-xl sm:right-[2%]"
        >
          <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">Fixed price</p>
          <p className="font-display text-2xl font-bold text-navy-900">{formatPrice(car.price)}</p>
          <p className="text-xs text-slate-500">EMI ₹{estimateEmi(car.price).toLocaleString('en-IN')}/mo</p>
        </motion.div>
      </AnimatePresence>

      {/* Inspection chip */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[14%] left-0 hidden items-center gap-2.5 rounded-2xl border border-white bg-white/85 py-2.5 pr-4 pl-2.5 shadow-[0_16px_40px_-16px_rgba(10,26,63,0.35)] backdrop-blur-xl sm:flex sm:left-[2%]"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500">
          <ShieldCheck className="h-5 w-5" />
        </span>
        <span>
          <span className="block text-sm font-bold text-navy-900">Certified</span>
          <span className="block text-xs text-slate-500">200-point checked</span>
        </span>
      </motion.div>

      {/* Car info bar */}
      <div className="relative z-10 mx-auto -mt-[12%] flex max-w-[560px] items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-3 pl-5 shadow-[0_24px_60px_-24px_rgba(10,26,63,0.3)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={`info-${car.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="min-w-0 flex-1"
          >
            <p className="truncate font-display font-bold text-navy-900">
              {car.year} {car.name}
            </p>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-500">
              <span className="flex items-center gap-1"><Gauge className="h-3.5 w-3.5" />{formatKmShort(car.kmDriven)}</span>
              <span className="flex items-center gap-1"><Fuel className="h-3.5 w-3.5" />{car.fuelType}</span>
              <span className="flex items-center gap-1"><Settings2 className="h-3.5 w-3.5" />{car.transmission}</span>
              <span className="hidden items-center gap-1 sm:flex"><MapPin className="h-3.5 w-3.5" />{car.city}</span>
            </p>
          </motion.div>
        </AnimatePresence>
        <div className="flex shrink-0 items-center gap-1.5">
          <button onClick={() => go(-1)} aria-label="Previous car" className="hidden h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-navy-900 sm:flex">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button onClick={() => go(1)} aria-label="Next car" className="hidden h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-navy-900 sm:flex">
            <ChevronRight className="h-5 w-5" />
          </button>
          <Link to={`/cars/${car.id}`} className="btn-dark !rounded-xl !px-4 !py-2.5">
            View <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Progress dots */}
      <div className="mt-5 flex justify-center gap-2">
        {SHOWCASE.map((c, i) => (
          <button
            key={c.id}
            onClick={() => setIndex(i)}
            aria-label={`Show ${c.name}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? 'w-8 bg-electric-500' : 'w-1.5 bg-slate-300 hover:bg-slate-400'}`}
          />
        ))}
      </div>
    </motion.div>
  )
}
