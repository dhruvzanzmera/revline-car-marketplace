import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { getBrandSummaries } from '../../utils/cars'
import { formatPrice } from '../../utils/format'
import { staggerContainer, staggerItem } from '../../utils/motion'
import CarImage from '../common/CarImage'
import { Link } from '../common/Link'
import SectionHeading from '../common/SectionHeading'

const BRANDS = getBrandSummaries()

export default function BrowseBrands() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Popular brands"
          title="Browse by brand"
          subtitle="From reliable everyday hatchbacks to German luxury — pick a badge you trust."
          action={
            <Link to="/cars" className="btn-outline">
              All {BRANDS.length} brands <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3"
        >
          {BRANDS.map((b, i) => (
            <motion.li key={b.brand} variants={staggerItem} className="max-lg:[&:last-child:nth-child(odd)]:col-span-2">
              {/* An odd last card spans both mobile columns, so it uses the horizontal layout. */}
              <BrandCard {...b} wide={BRANDS.length % 2 === 1 && i === BRANDS.length - 1} />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

function BrandCard({ brand, count, minPrice, fuels, cover, wide }) {
  // Compact vertical card on phones, horizontal from `sm` up (or always, when `wide`).
  const row = wide ? 'flex-row items-center gap-4 p-3' : 'flex-col gap-3 p-2.5 sm:flex-row sm:items-center sm:gap-4 sm:p-3'
  const show = wide ? 'flex' : 'hidden sm:flex'

  return (
    <Link
      to={`/cars?brand=${encodeURIComponent(brand)}`}
      aria-label={`Browse ${count} used ${brand} ${count === 1 ? 'car' : 'cars'}`}
      className={`group flex h-full rounded-2xl border border-slate-200/80 bg-slate-50/50 transition-all duration-300 hover:-translate-y-1 hover:border-electric-200 hover:bg-white hover:shadow-card-hover ${row}`}
    >
      <div className={`relative shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-slate-200/70 xl:w-36 ${wide ? 'w-32' : 'w-full sm:w-32'}`}>
        <CarImage
          src={cover.image}
          alt={`${brand} ${cover.name}`}
          label={brand}
          className="aspect-[16/10]"
          imgClassName="transition-transform duration-500 group-hover:scale-110"
        />
        <span className="absolute top-1.5 left-1.5 rounded-md bg-navy-900/85 px-1.5 py-0.5 text-[10px] font-bold text-white backdrop-blur">
          {count} {count === 1 ? 'car' : 'cars'}
        </span>
      </div>

      <div className={`min-w-0 flex-1 ${wide ? '' : 'px-1 pb-1 sm:p-0'}`}>
        <h3 className="truncate text-base font-bold transition-colors group-hover:text-electric-600">{brand}</h3>
        <p className="mt-0.5 text-sm text-slate-500">
          from <span className="font-semibold text-navy-900">{formatPrice(minPrice)}</span>
        </p>
        <div className={`mt-2 flex-wrap gap-1 ${show}`}>
          {fuels.map((f) => (
            <span key={f} className="rounded-md bg-white px-1.5 py-0.5 text-[11px] font-semibold text-slate-500 ring-1 ring-slate-200">
              {f}
            </span>
          ))}
        </div>
      </div>

      <span className={`mr-1 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-slate-400 ring-1 ring-slate-200 transition-all duration-300 group-hover:rotate-45 group-hover:bg-electric-500 group-hover:text-white group-hover:ring-electric-500 ${show}`}>
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </Link>
  )
}
