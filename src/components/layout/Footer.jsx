import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'
import { Link } from '../common/Link'
import { toast } from 'react-toastify'
import { COMPANY } from '../../data/content'
import { BRANDS } from '../../utils/cars'
import { isEmail } from '../../utils/validation'
import Logo from '../common/Logo'
import SocialIcons from './SocialIcons'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const [email, setEmail] = useState('')

  const subscribe = (e) => {
    e.preventDefault()
    if (!isEmail(email)) {
      toast.error('Please enter a valid email address')
      return
    }
    toast.success('You’re subscribed! New arrivals will land in your inbox.')
    setEmail('')
  }

  const columns = [
    {
      title: 'Marketplace',
      links: [
        { to: '/cars', label: 'Browse all cars' },
        { to: '/sell-car', label: 'Sell your car' },
        { to: '/wishlist', label: 'Your wishlist' },
        { to: '/cars?sort=newest', label: 'Newest arrivals' },
      ],
    },
    {
      title: 'Popular brands',
      links: BRANDS.slice(0, 5).map((b) => ({ to: `/cars?brand=${encodeURIComponent(b)}`, label: `Used ${b}` })),
    },
    {
      title: 'Company',
      links: [
        { to: '/about', label: 'About us' },
        { to: '/contact', label: 'Contact' },
        { to: '/contact#faq', label: 'FAQs' },
      ],
    },
  ]

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-slate-400">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-electric-600/15 blur-[120px]" />
      <div className="container-page relative">
        <div className="grid gap-10 border-b border-white/10 py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              Inspected, fairly priced and honestly described pre-owned cars across Gujarat. Buy with confidence, sell without the hassle.
            </p>
            <SocialIcons className="mt-6" />
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="mb-4 text-sm font-semibold text-white">{col.title}</h4>
                <ul className="space-y-2.5 text-sm">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className="transition hover:text-white">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="lg:col-span-3">
            <h4 className="mb-4 text-sm font-semibold text-white">Get new arrivals first</h4>
            <form onSubmit={subscribe} className="flex rounded-xl bg-white/5 p-1.5 ring-1 ring-white/10 focus-within:ring-electric-500" noValidate>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                aria-label="Email address"
                className="min-w-0 flex-1 bg-transparent px-3 text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button type="submit" aria-label="Subscribe" className="flex h-10 w-10 items-center justify-center rounded-lg bg-electric-500 text-white transition hover:bg-electric-600">
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-electric-400" />{COMPANY.phone}</li>
              <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-electric-400" />{COMPANY.email}</li>
              <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-electric-400" />{COMPANY.hours}</li>
              <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-electric-400" />{COMPANY.address}</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-3 py-6 text-xs sm:flex-row">
          <p>© {YEAR} {COMPANY.name}. All rights reserved.</p>
          <p>EMI estimates are indicative. Listings shown are sample data.</p>
        </div>
      </div>
    </footer>
  )
}
