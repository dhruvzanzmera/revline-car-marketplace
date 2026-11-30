import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Heart, Menu, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Link, NavLink } from '../common/Link'
import { COMPANY } from '../../data/content'
import useWishlist from '../../hooks/useWishlist'
import Logo from '../common/Logo'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/cars', label: 'Browse Cars' },
  { to: '/sell-car', label: 'Sell Your Car' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

/** Routes that start with a dark hero, so the bar can sit transparent over it. */
const DARK_TOP = new Set(['/cars', '/sell-car', '/about', '/contact', '/wishlist'])
const isDarkTop = (path) => DARK_TOP.has(path.replace(/\/+$/, '') || '/')

export default function Navbar() {
  const { pathname } = useLocation()
  const { count } = useWishlist()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || !isDarkTop(pathname)

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          solid ? 'border-b border-slate-200/70 bg-white/85 shadow-[0_8px_30px_-18px_rgba(10,26,63,0.35)] backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <div className="container-page flex h-[72px] items-center justify-between gap-6">
          <Logo light={!solid} />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? solid ? 'text-electric-600' : 'text-white'
                      : solid ? 'text-slate-600 hover:text-navy-900' : 'text-slate-300 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-electric-500"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <WishlistLink count={count} solid={solid} />
            <Link to="/sell-car" className="btn-primary hidden !py-2.5 sm:inline-flex">
              Sell your car <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className={`flex h-11 w-11 items-center justify-center rounded-xl transition lg:hidden ${
                solid ? 'bg-slate-100 text-navy-900 hover:bg-slate-200' : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && <MobileDrawer onClose={() => setOpen(false)} count={count} />}
      </AnimatePresence>
    </>
  )
}

function WishlistLink({ count, solid }) {
  return (
    <Link
      to="/wishlist"
      aria-label={`Wishlist, ${count} saved`}
      className={`relative flex h-11 w-11 items-center justify-center rounded-xl transition ${
        solid ? 'bg-slate-100 text-navy-900 hover:bg-electric-50 hover:text-electric-600' : 'bg-white/10 text-white hover:bg-white/20'
      }`}
    >
      <Heart className="h-5 w-5" />
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 20 }}
            className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-electric-500 px-1 text-[11px] font-bold text-white ring-2 ring-white"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </Link>
  )
}

function MobileDrawer({ onClose, count }) {
  return (
    <motion.div className="fixed inset-0 z-[70] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm" onClick={onClose} />
      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="absolute top-0 right-0 flex h-full w-[86%] max-w-sm flex-col bg-white shadow-2xl"
      >
        <div className="flex h-[72px] items-center justify-between border-b border-slate-100 px-5">
          <Logo onClick={onClose} />
          <button onClick={onClose} aria-label="Close menu" className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-navy-900">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Mobile">
          {[...NAV_LINKS, { to: '/wishlist', label: 'Wishlist' }].map((link, i) => (
            <motion.div key={link.to} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.1 }}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition ${
                    isActive ? 'bg-electric-50 text-electric-600' : 'text-navy-900 hover:bg-slate-50'
                  }`
                }
              >
                {link.label}
                {link.to === '/wishlist' && count > 0 && (
                  <span className="rounded-full bg-electric-500 px-2 py-0.5 text-xs font-bold text-white">{count}</span>
                )}
              </NavLink>
            </motion.div>
          ))}
        </nav>
        <div className="space-y-3 border-t border-slate-100 p-5">
          <Link to="/sell-car" onClick={onClose} className="btn-primary w-full">Sell your car</Link>
          <a href={`tel:${COMPANY.phone.replace(/\s/g, '')}`} className="btn-outline w-full">
            <Phone className="h-4 w-4" /> {COMPANY.phone}
          </a>
        </div>
      </motion.aside>
    </motion.div>
  )
}
