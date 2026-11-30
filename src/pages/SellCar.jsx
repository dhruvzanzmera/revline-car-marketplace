import { AnimatePresence, motion } from 'framer-motion'
import { BadgeCheck, CheckCircle2, Clock, Fuel, Gauge, IndianRupee, MapPin, Send, Settings2, ShieldCheck, UserRound, Users } from 'lucide-react'
import { useState } from 'react'
import { Link } from '../components/common/Link'
import { toast } from 'react-toastify'
import ImageUploader from '../components/cars/ImageUploader'
import FormField from '../components/common/FormField'
import PageHeader from '../components/common/PageHeader'
import Reveal from '../components/common/Reveal'
import Spinner from '../components/common/Spinner'
import useSEO from '../hooks/useSEO'
import useForm from '../hooks/useForm'
import { BRANDS, CITIES, FUEL_TYPES, OWNER_TYPES, TRANSMISSIONS } from '../utils/cars'
import { formatKmShort, formatPrice } from '../utils/format'
import { isPhone, required } from '../utils/validation'

const CURRENT_YEAR = new Date().getFullYear()
const YEAR_OPTIONS = Array.from({ length: 21 }, (_, i) => CURRENT_YEAR - i)
const FUELS = [...new Set([...FUEL_TYPES, 'CNG', 'Electric', 'Hybrid'])]
const OWNERS = [...new Set([...OWNER_TYPES, '3rd Owner', '4th Owner or more'])]

const INITIAL = {
  name: '',
  brand: '',
  year: '',
  price: '',
  kmDriven: '',
  fuelType: '',
  transmission: '',
  owner: '',
  location: '',
  description: '',
  sellerName: '',
  phone: '',
}

const RULES = {
  name: (v) => (!v.trim() ? 'Car name is required' : v.trim().length < 3 ? 'Name looks too short' : undefined),
  brand: required('Brand'),
  year: required('Manufacturing year'),
  price: (v) => {
    const n = Number(v)
    if (!v) return 'Expected price is required'
    if (!Number.isFinite(n) || n < 50000) return 'Enter a price of at least ₹50,000'
    if (n > 50000000) return 'Price looks too high — please check'
  },
  kmDriven: (v) => {
    const n = Number(v)
    if (v === '') return 'Kilometres driven is required'
    if (!Number.isInteger(n) || n < 0) return 'Enter a whole number of kilometres'
    if (n > 1000000) return 'That’s a lot of kilometres — please check'
  },
  fuelType: required('Fuel type'),
  transmission: required('Transmission'),
  owner: required('Ownership'),
  location: required('Location'),
  description: (v) => (v.trim().length < 30 ? `Describe your car in at least 30 characters (${v.trim().length}/30)` : undefined),
  sellerName: required('Your name'),
  phone: (v) => (!v.trim() ? 'Phone number is required' : !isPhone(v) ? 'Enter a valid 10-digit mobile number' : undefined),
}

export default function SellCar() {
  useSEO({
    title: 'Sell Your Car Online at the Best Price',
    description: 'Sell your used car in Gujarat in minutes. List for free, reach verified buyers, get a fair price and let Revline handle the RC transfer and paperwork.',
  })
  const form = useForm(INITIAL, RULES)
  const { values, errors, bind, check, reset, submitting, setSubmitting } = form
  const [images, setImages] = useState([])
  const [imageError, setImageError] = useState('')
  const [submitted, setSubmitted] = useState(null)

  const onImages = (next) => {
    setImages(next)
    if (next.length) setImageError('')
  }

  const submit = async (e) => {
    e.preventDefault()
    const ok = check()
    const hasImages = images.length > 0
    setImageError(hasImages ? '' : 'Add at least one photo of your car')
    if (!ok || !hasImages) {
      toast.error('Please fix the highlighted fields')
      if (ok && !hasImages) document.querySelector('[name="images"]')?.focus()
      return
    }
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 1200)) // simulated API call
    setSubmitting(false)
    setSubmitted({ ...values, photos: images.length, ref: `RVL-${Date.now().toString().slice(-6)}` })
    toast.success('Your car has been submitted for review!')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const startOver = () => {
    images.forEach((img) => URL.revokeObjectURL(img.url))
    setImages([])
    reset()
    setSubmitted(null)
  }

  return (
    <>
      <PageHeader
        eyebrow="Sell with Revline"
        title="Sell your car at the right price"
        subtitle="List in minutes, reach thousands of verified buyers and let us handle the paperwork."
        crumbs={[{ label: 'Sell Your Car' }]}
      >
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-300">
          {[
            { icon: Clock, text: 'Live within 24 hours' },
            { icon: Users, text: 'Verified buyers only' },
            { icon: ShieldCheck, text: 'Free RC transfer support' },
          ].map(({ icon: Icon, text }) => (
            <span key={text} className="flex items-center gap-2"><Icon className="h-4 w-4 text-electric-300" /> {text}</span>
          ))}
        </div>
      </PageHeader>

      <section className="py-12 sm:py-16">
        <div className="container-page">
          <AnimatePresence mode="wait">
            {submitted ? (
              <SuccessCard key="done" data={submitted} onReset={startOver} />
            ) : (
              <motion.div key="form" exit={{ opacity: 0, y: -12 }} className="grid gap-8 lg:grid-cols-[1fr_360px]">
                <form onSubmit={submit} noValidate className="space-y-6">
                  <FormSection step={1} title="Car details" subtitle="Tell buyers what you’re selling.">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <FormField label="Car name / variant" error={errors.name} required className="sm:col-span-2">
                        <input className="input" placeholder="e.g. Hyundai Creta SX" {...bind('name')} />
                      </FormField>
                      <FormField label="Brand" error={errors.brand} required>
                        <select className="input" {...bind('brand')}>
                          <option value="">Select brand</option>
                          {[...BRANDS, 'Other'].map((b) => <option key={b}>{b}</option>)}
                        </select>
                      </FormField>
                      <FormField label="Manufacturing year" error={errors.year} required>
                        <select className="input" {...bind('year')}>
                          <option value="">Select year</option>
                          {YEAR_OPTIONS.map((y) => <option key={y}>{y}</option>)}
                        </select>
                      </FormField>
                      <FormField label="Expected selling price (₹)" error={errors.price} required hint={values.price && !errors.price ? `≈ ${formatPrice(values.price)}` : 'Enter the full amount in rupees'}>
                        <input className="input" type="number" inputMode="numeric" min="0" placeholder="e.g. 850000" {...bind('price')} />
                      </FormField>
                      <FormField label="Kilometres driven" error={errors.kmDriven} required>
                        <input className="input" type="number" inputMode="numeric" min="0" placeholder="e.g. 42000" {...bind('kmDriven')} />
                      </FormField>
                    </div>
                  </FormSection>

                  <FormSection step={2} title="Specifications & ownership">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <FormField label="Fuel type" error={errors.fuelType} required>
                        <select className="input" {...bind('fuelType')}>
                          <option value="">Select fuel type</option>
                          {FUELS.map((f) => <option key={f}>{f}</option>)}
                        </select>
                      </FormField>
                      <FormField label="Transmission" error={errors.transmission} required>
                        <select className="input" {...bind('transmission')}>
                          <option value="">Select transmission</option>
                          {TRANSMISSIONS.map((t) => <option key={t}>{t}</option>)}
                        </select>
                      </FormField>
                      <FormField label="Ownership" error={errors.owner} required>
                        <select className="input" {...bind('owner')}>
                          <option value="">Select ownership</option>
                          {OWNERS.map((o) => <option key={o}>{o}</option>)}
                        </select>
                      </FormField>
                      <FormField label="Location" error={errors.location} required hint="City where the car can be inspected">
                        <input className="input" list="sell-cities" placeholder="e.g. Surat" {...bind('location')} />
                      </FormField>
                      <datalist id="sell-cities">
                        {CITIES.map((c) => <option key={c} value={c} />)}
                      </datalist>
                      <FormField label="Description" error={errors.description} required className="sm:col-span-2" hint="Mention service history, accessories, tyre condition, insurance validity…">
                        <textarea className="input min-h-32 resize-y" placeholder="Describe the condition and highlights of your car" {...bind('description')} />
                      </FormField>
                    </div>
                  </FormSection>

                  <FormSection step={3} title="Photos" subtitle="Cars with 5+ clear photos get 3× more enquiries. The first photo is the cover.">
                    <ImageUploader images={images} onChange={onImages} error={imageError} />
                    <AnimatePresence>
                      {imageError && (
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-2 text-xs font-semibold text-rose-600">
                          {imageError}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </FormSection>

                  <FormSection step={4} title="Your contact details">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <FormField label="Your name" error={errors.sellerName} required>
                        <input className="input" autoComplete="name" placeholder="Full name" {...bind('sellerName')} />
                      </FormField>
                      <FormField label="Mobile number" error={errors.phone} required>
                        <input className="input" type="tel" autoComplete="tel" placeholder="98765 43210" {...bind('phone')} />
                      </FormField>
                    </div>
                  </FormSection>

                  <div className="flex flex-col-reverse items-center justify-between gap-4 sm:flex-row">
                    <p className="text-xs text-slate-400">By submitting you agree to our listing guidelines. We never share your number publicly.</p>
                    <button type="submit" disabled={submitting} className="btn-primary w-full !px-8 !py-3.5 text-base sm:w-auto">
                      {submitting ? <Spinner /> : <Send className="h-4 w-4" />}
                      {submitting ? 'Submitting…' : 'Submit listing'}
                    </button>
                  </div>
                </form>

                <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
                  <ListingPreview values={values} cover={images[0]?.url} photoCount={images.length} />
                  <Reveal className="card p-6">
                    <h3 className="font-bold">Tips for a faster sale</h3>
                    <ul className="mt-4 space-y-3 text-sm text-slate-600">
                      {['Shoot in daylight from front, rear, sides and interior', 'Price within 5% of similar listings', 'Keep RC, insurance and service records handy', 'Reply to enquiries within a few hours'].map((t) => (
                        <li key={t} className="flex gap-2.5"><BadgeCheck className="h-4 w-4 shrink-0 translate-y-0.5 text-electric-500" /> {t}</li>
                      ))}
                    </ul>
                  </Reveal>
                </aside>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}

function FormSection({ step, title, subtitle, children }) {
  return (
    <Reveal className="card p-6 sm:p-8">
      <div className="mb-6 flex items-start gap-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-900 font-display text-sm font-bold text-white">{step}</span>
        <div>
          <h2 className="text-lg font-bold">{title}</h2>
          {subtitle && <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>}
        </div>
      </div>
      {children}
    </Reveal>
  )
}

function ListingPreview({ values, cover, photoCount }) {
  const title = values.name.trim() || 'Your car name'
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
        <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">Live preview</p>
        <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> Updating
        </span>
      </div>
      <div className="relative aspect-[16/10] bg-gradient-to-br from-navy-900 to-electric-600">
        {cover ? (
          <img src={cover} alt="Cover preview" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full flex-col items-center justify-center text-white/70">
            <IndianRupee className="h-8 w-8" />
            <p className="mt-2 text-sm">Your cover photo appears here</p>
          </div>
        )}
        {values.year && <span className="absolute top-3 left-3 rounded-lg bg-white/90 px-2.5 py-1 text-xs font-bold text-navy-900">{values.year}</span>}
        {photoCount > 0 && <span className="absolute right-3 bottom-3 rounded-lg bg-navy-950/70 px-2 py-1 text-xs font-semibold text-white">{photoCount} photo{photoCount > 1 ? 's' : ''}</span>}
      </div>
      <div className="p-5">
        <p className="text-xs font-bold tracking-wider text-electric-500 uppercase">{values.brand || 'Brand'}</p>
        <h3 className={`mt-1 truncate text-lg font-bold ${values.name ? '' : '!text-slate-300'}`}>{title}</h3>
        <ul className="mt-4 grid grid-cols-2 gap-2 text-[13px] text-slate-500">
          <li className="flex items-center gap-1.5"><Gauge className="h-3.5 w-3.5 text-slate-400" /> {values.kmDriven ? formatKmShort(values.kmDriven) : '— km'}</li>
          <li className="flex items-center gap-1.5"><Fuel className="h-3.5 w-3.5 text-slate-400" /> {values.fuelType || 'Fuel'}</li>
          <li className="flex items-center gap-1.5"><Settings2 className="h-3.5 w-3.5 text-slate-400" /> {values.transmission || 'Transmission'}</li>
          <li className="flex items-center gap-1.5"><UserRound className="h-3.5 w-3.5 text-slate-400" /> {values.owner || 'Owner'}</li>
        </ul>
        <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-4">
          <p className="font-display text-xl font-bold text-navy-900">{Number(values.price) > 0 ? formatPrice(values.price) : '₹ —'}</p>
          <p className="flex items-center gap-1 text-xs text-slate-500"><MapPin className="h-3.5 w-3.5" /> {values.location || 'City'}</p>
        </div>
      </div>
    </div>
  )
}

function SuccessCard({ data, onReset }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="card mx-auto max-w-2xl px-6 py-14 text-center sm:px-12"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.15 }}
        className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 ring-8 ring-emerald-50/50"
      >
        <CheckCircle2 className="h-10 w-10 text-emerald-500" />
      </motion.div>
      <h2 className="mt-6 text-3xl font-bold">Listing submitted!</h2>
      <p className="mx-auto mt-3 max-w-md text-slate-500">
        Thanks {data.sellerName.split(' ')[0]}! Our team will review your <strong className="text-navy-900">{data.year} {data.name}</strong> and call you on {data.phone} within 24 hours.
      </p>
      <dl className="mx-auto mt-8 grid max-w-md grid-cols-3 gap-3 rounded-2xl bg-slate-50 p-4 text-sm">
        <div><dt className="text-slate-400">Reference</dt><dd className="font-bold text-navy-900">{data.ref}</dd></div>
        <div><dt className="text-slate-400">Asking price</dt><dd className="font-bold text-navy-900">{formatPrice(data.price)}</dd></div>
        <div><dt className="text-slate-400">Photos</dt><dd className="font-bold text-navy-900">{data.photos}</dd></div>
      </dl>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <button onClick={onReset} className="btn-primary">List another car</button>
        <Link to="/cars" className="btn-outline">Browse cars</Link>
      </div>
    </motion.div>
  )
}
