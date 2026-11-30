import { motion } from 'framer-motion'
import { ArrowUpRight, Fuel, Gauge, MapPin, Settings2, UserRound } from 'lucide-react'
import { Link } from '../common/Link'
import { estimateEmi, formatKmShort, formatPrice } from '../../utils/format'
import CarImage from '../common/CarImage'
import { staggerItem } from '../../utils/motion'
import WishlistButton from './WishlistButton'

export function CarSpecChips({ car, className = '' }) {
  const specs = [
    { icon: Gauge, label: formatKmShort(car.kmDriven) },
    { icon: Fuel, label: car.fuelType },
    { icon: Settings2, label: car.transmission },
    { icon: UserRound, label: car.owner },
  ]
  return (
    <ul className={`grid grid-cols-2 gap-x-3 gap-y-2 text-[13px] text-slate-500 ${className}`}>
      {specs.map(({ icon: Icon, label }) => (
        <li key={label} className="flex items-center gap-1.5 truncate">
          <Icon className="h-3.5 w-3.5 shrink-0 text-slate-400" /> {label}
        </li>
      ))}
    </ul>
  )
}

export default function CarCard({ car, view = 'grid' }) {
  const list = view === 'list'
  return (
    <motion.article variants={staggerItem} className="group h-full">
      <Link
        to={`/cars/${car.id}`}
        className={`card flex h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-electric-200 hover:shadow-card-hover ${
          list ? 'flex-col sm:flex-row' : 'flex-col'
        }`}
      >
        <div className={`relative shrink-0 ${list ? 'sm:w-80' : ''}`}>
          <CarImage
            src={car.image}
            alt={car.name}
            label={car.name}
            className={list ? 'aspect-[16/10] sm:aspect-auto sm:h-full' : 'aspect-[16/10]'}
            imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.07]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent opacity-80" />
          <div className="absolute top-3 left-3 flex gap-1.5">
            <span className="rounded-lg bg-white/90 px-2.5 py-1 text-xs font-bold text-navy-900 backdrop-blur">{car.year}</span>
            {car.owner.startsWith('1') && (
              <span className="rounded-lg bg-electric-500 px-2.5 py-1 text-xs font-bold text-white">1st Owner</span>
            )}
          </div>
          <WishlistButton car={car} className="absolute top-3 right-3" />
          <span className="absolute bottom-3 left-3 flex items-center gap-1 text-xs font-semibold text-white">
            <MapPin className="h-3.5 w-3.5" /> {car.city}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="text-xs font-bold tracking-wider text-electric-500 uppercase">{car.brand}</p>
          <h3 className="mt-1 line-clamp-1 text-lg font-bold transition-colors group-hover:text-electric-600">{car.name}</h3>
          {list && <p className="mt-2 line-clamp-2 text-sm text-slate-500">{car.description}</p>}
          <CarSpecChips car={car} className="mt-4 mb-5" />
          <div className="mt-auto flex items-end justify-between border-t border-slate-100 pt-4">
            <div>
              <p className="font-display text-xl font-bold text-navy-900">{formatPrice(car.price)}</p>
              <p className="text-xs text-slate-400">EMI from ₹{estimateEmi(car.price).toLocaleString('en-IN')}/mo</p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-navy-900 transition-all duration-300 group-hover:rotate-45 group-hover:bg-electric-500 group-hover:text-white">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
