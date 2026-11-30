import { motion } from 'framer-motion'
import {
  BadgeCheck,
  CalendarDays,
  CarFront,
  ChevronRight,
  Clock,
  Fuel,
  Gauge,
  MapPin,
  MessageCircle,
  Palette,
  Phone,
  Settings2,
  Share2,
  ShieldCheck,
  Star,
  UserRound,
} from 'lucide-react'
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { useParams } from 'react-router-dom'
import { Link } from '../components/common/Link'
import { toast } from 'react-toastify'
import CarGrid from '../components/cars/CarGrid'
import ImageGallery from '../components/cars/ImageGallery'
import WishlistButton from '../components/cars/WishlistButton'
import EmptyState from '../components/common/EmptyState'
import FormField from '../components/common/FormField'
import Modal from '../components/common/Modal'
import Reveal from '../components/common/Reveal'
import SectionHeading from '../components/common/SectionHeading'
import Spinner from '../components/common/Spinner'
import useSEO from '../hooks/useSEO'
import { breadcrumbSchema, carSchema, graph } from '../utils/seo'
import useForm from '../hooks/useForm'
import { getCarById, getSeller, getSimilarCars } from '../utils/cars'
import { estimateEmi, formatFullPrice, formatKm, formatPrice } from '../utils/format'
import { isPhone, required } from '../utils/validation'

export default function CarDetails() {
  const { id } = useParams()
  const car = getCarById(id)
  useSEO(
    car
      ? {
          title: `Used ${car.year} ${car.name} in ${car.city} – ${formatPrice(car.price)}`,
          description: `${car.year} ${car.name} for sale in ${car.location}: ${formatKm(car.kmDriven)}, ${car.fuelType}, ${car.transmission}, ${car.owner}. ${car.description}`.slice(0, 160),
          // Social networks don't render AVIF previews; fall back to the site share image.
          image: /\.(jpe?g|png|webp)$/i.test(car.image) ? car.image : undefined,
          type: 'product',
          jsonLd: graph(
            carSchema(car),
            breadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Browse Cars', path: '/cars' },
              { name: car.name, path: `/cars/${car.id}` },
            ]),
          ),
        }
      : { title: 'Car not found', noindex: true },
  )
  const [contactOpen, setContactOpen] = useState(false)

  if (!car) {
    return (
      <div className="container-page pt-32 pb-24">
        <EmptyState icon={CarFront} title="This car isn’t available" message="It may have been sold or the link is incorrect. Plenty more great cars are waiting.">
          <Link to="/cars" className="btn-primary">Browse all cars</Link>
        </EmptyState>
      </div>
    )
  }

  const seller = getSeller(car)
  const similar = getSimilarCars(car, 3)
  const whatsappText = encodeURIComponent(
    `Hi, I'm interested in the ${car.year} ${car.name} (${formatPrice(car.price)}, ${formatKm(car.kmDriven)}) listed on Revline in ${car.city}. Is it still available?`,
  )
  const whatsappUrl = `https://wa.me/${seller.whatsapp}?text=${whatsappText}`

  const specs = [
    { icon: CalendarDays, label: 'Manufacturing year', value: car.year },
    { icon: Gauge, label: 'Kilometres driven', value: formatKm(car.kmDriven) },
    { icon: Fuel, label: 'Fuel type', value: car.fuelType },
    { icon: Settings2, label: 'Transmission', value: car.transmission },
    { icon: UserRound, label: 'Ownership', value: car.owner },
    { icon: Palette, label: 'Colour', value: car.color },
    { icon: CarFront, label: 'Brand', value: car.brand },
    { icon: MapPin, label: 'Location', value: car.location },
  ]

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: car.name, url })
      else {
        await navigator.clipboard.writeText(url)
        toast.success('Link copied to clipboard')
      }
    } catch (err) {
      if (err?.name !== 'AbortError') toast.error('Couldn’t share this link')
    }
  }

  return (
    <>
      <div className="container-page pt-24 pb-16 sm:pt-28">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
          <Link to="/" className="hover:text-navy-900">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/cars" className="hover:text-navy-900">Browse Cars</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to={`/cars?brand=${encodeURIComponent(car.brand)}`} className="hover:text-navy-900">{car.brand}</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-navy-900">{car.name}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[1.55fr_1fr] lg:gap-10">
          {/* Left column */}
          <div className="min-w-0 space-y-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <ImageGallery
                images={car.gallery?.length ? car.gallery : [car.image]}
                alt={car.name}
                badges={
                  <>
                    <span className="flex items-center gap-1.5 rounded-lg bg-white/90 px-3 py-1.5 text-xs font-bold text-navy-900 backdrop-blur">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Inspected
                    </span>
                    {car.owner.startsWith('1') && (
                      <span className="rounded-lg bg-electric-500 px-3 py-1.5 text-xs font-bold text-white">1st Owner</span>
                    )}
                  </>
                }
              />
            </motion.div>

            {/* Highlights strip */}
            <Reveal className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {specs.slice(0, 4).map(({ icon: Icon, label, value }) => (
                <div key={label} className="card flex flex-col items-center gap-1.5 px-3 py-5 text-center">
                  <Icon className="h-5 w-5 text-electric-500" />
                  <p className="font-display font-bold text-navy-900">{value}</p>
                  <p className="text-xs text-slate-500">{label}</p>
                </div>
              ))}
            </Reveal>

            <Reveal className="card p-6 sm:p-8">
              <h2 className="text-xl font-bold">Specifications</h2>
              <dl className="mt-5 grid gap-x-8 sm:grid-cols-2">
                {specs.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center justify-between gap-4 border-b border-dashed border-slate-200 py-3.5">
                    <dt className="flex items-center gap-2.5 text-sm text-slate-500">
                      <Icon className="h-4 w-4 text-slate-400" /> {label}
                    </dt>
                    <dd className="text-right text-sm font-semibold text-navy-900">{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal className="card p-6 sm:p-8">
              <h2 className="text-xl font-bold">About this car</h2>
              <p className="mt-4 leading-relaxed text-slate-600">{car.description}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {['200-point inspection passed', 'Verified RC & insurance', 'Odometer reading verified', 'Free doorstep test drive'].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-navy-900">
                    <BadgeCheck className="h-5 w-5 shrink-0 text-emerald-500" /> {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Right column */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="card p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs font-bold tracking-wider text-electric-500 uppercase">{car.brand} · {car.year}</p>
                <button onClick={share} aria-label="Share listing" className="-mt-1 flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-navy-900">
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
              <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{car.name}</h1>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
                <MapPin className="h-4 w-4" /> {car.location}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
                {[formatKm(car.kmDriven), car.fuelType, car.transmission, car.owner].map((t) => (
                  <span key={t} className="rounded-lg bg-slate-100 px-2.5 py-1">{t}</span>
                ))}
              </div>

              <div className="mt-6 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 p-5 text-white">
                <p className="text-sm text-slate-300">Fixed price</p>
                <p className="mt-1 font-display text-3xl font-bold sm:text-4xl">{formatPrice(car.price)}</p>
                <p className="mt-1 text-xs text-slate-400">{formatFullPrice(car.price)} · inclusive of RC transfer</p>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
                  <span className="text-slate-300">EMI from</span>
                  <span className="font-bold">₹{estimateEmi(car.price).toLocaleString('en-IN')}/month</span>
                </div>
              </div>

              <div className="mt-6 grid gap-3">
                <button onClick={() => setContactOpen(true)} className="btn-primary w-full !py-3.5 text-base">
                  <Phone className="h-5 w-5" /> Contact seller
                </button>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full !py-3.5 text-base">
                  <MessageCircle className="h-5 w-5" /> Enquire on WhatsApp
                </a>
                <WishlistButton car={car} variant="full" className="w-full" />
              </div>
            </motion.div>

            <SellerCard seller={seller} />
          </aside>
        </div>
      </div>

      {similar.length > 0 && (
        <section className="border-t border-slate-200/70 bg-white py-16 sm:py-20">
          <div className="container-page">
            <SectionHeading
              eyebrow="You may also like"
              title="Similar cars"
              action={<Link to={`/cars?brand=${encodeURIComponent(car.brand)}`} className="btn-outline">More from {car.brand}</Link>}
            />
            <CarGrid cars={similar} />
          </div>
        </section>
      )}

      {/* Mobile sticky action bar */}
      {createPortal(
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-slate-200 bg-white/95 p-3 backdrop-blur lg:hidden">
          <div className="min-w-0 flex-1 pl-1">
            <p className="truncate text-xs text-slate-500">{car.name}</p>
            <p className="font-display text-lg font-bold text-navy-900">{formatPrice(car.price)}</p>
          </div>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Enquire on WhatsApp" className="btn-whatsapp !px-3.5">
            <MessageCircle className="h-5 w-5" />
          </a>
          <button onClick={() => setContactOpen(true)} className="btn-primary">Contact</button>
        </div>,
        document.body,
      )}
      <div className="h-16 lg:hidden" />

      <Modal open={contactOpen} onClose={() => setContactOpen(false)} title="Contact seller">
        <ContactSellerForm car={car} seller={seller} onDone={() => setContactOpen(false)} />
      </Modal>
    </>
  )
}

function SellerCard({ seller }) {
  return (
    <Reveal className="card p-6">
      <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">Seller information</p>
      <div className="mt-4 flex items-center gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-electric-400 to-electric-700 text-white">
          {seller.type === 'Verified Dealer' ? <ShieldCheck className="h-6 w-6" /> : <UserRound className="h-6 w-6" />}
        </span>
        <div className="min-w-0">
          <p className="truncate font-bold text-navy-900">{seller.name}</p>
          <p className="flex items-center gap-1 text-sm text-slate-500">
            <BadgeCheck className="h-4 w-4 text-electric-500" /> {seller.type}
          </p>
        </div>
      </div>
      <ul className="mt-5 space-y-2.5 text-sm text-slate-600">
        <li className="flex items-center gap-2.5"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {seller.rating} seller rating</li>
        <li className="flex items-center gap-2.5"><Clock className="h-4 w-4 text-slate-400" /> {seller.responseTime}</li>
        <li className="flex items-center gap-2.5"><CalendarDays className="h-4 w-4 text-slate-400" /> On Revline since {seller.memberSince}</li>
      </ul>
    </Reveal>
  )
}

const contactRules = {
  name: required('Your name'),
  phone: (v) => (!v.trim() ? 'Phone number is required' : !isPhone(v) ? 'Enter a valid 10-digit mobile number' : undefined),
  message: (v) => (v.trim().length < 10 ? 'Please write at least 10 characters' : undefined),
}

function ContactSellerForm({ car, seller, onDone }) {
  const { bind, errors, check, submitting, setSubmitting } = useForm(
    { name: '', phone: '', message: `Hi, I'm interested in your ${car.year} ${car.name}. Is it still available for a test drive?` },
    contactRules,
  )

  const submit = async (e) => {
    e.preventDefault()
    if (!check()) return
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 900)) // simulated request
    setSubmitting(false)
    toast.success(`Enquiry sent! ${seller.name.split('·')[0].trim()} will contact you shortly.`)
    onDone()
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-navy-900">{car.year} {car.name}</p>
          <p className="text-xs text-slate-500">{formatPrice(car.price)} · {car.city}</p>
        </div>
        <a href={`tel:${seller.phone.replace(/\s/g, '')}`} className="btn-outline !px-3 !py-2 text-xs">
          <Phone className="h-3.5 w-3.5" /> Call
        </a>
      </div>
      <FormField label="Your name" error={errors.name} required>
        <input className="input" placeholder="Full name" autoComplete="name" {...bind('name')} />
      </FormField>
      <FormField label="Mobile number" error={errors.phone} required>
        <input className="input" type="tel" placeholder="98765 43210" autoComplete="tel" {...bind('phone')} />
      </FormField>
      <FormField label="Message" error={errors.message} required>
        <textarea className="input min-h-28 resize-y" {...bind('message')} />
      </FormField>
      <button type="submit" disabled={submitting} className="btn-primary w-full !py-3.5">
        {submitting ? <Spinner /> : <Phone className="h-4 w-4" />}
        {submitting ? 'Sending…' : 'Send enquiry'}
      </button>
      <p className="text-center text-xs text-slate-400">Your number is shared only with this seller.</p>
    </form>
  )
}
