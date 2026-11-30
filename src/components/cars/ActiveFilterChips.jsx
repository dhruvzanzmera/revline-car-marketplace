import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { BUDGETS, KM_RANGES, MULTI_KEYS } from '../../utils/cars'

/** Turns the filter object into removable chips. */
export default function ActiveFilterChips({ filters, setFilter, toggleValue, clearAll }) {
  const chips = []
  if (filters.q) chips.push({ key: 'q', label: `“${filters.q}”`, remove: () => setFilter('q', '') })
  for (const key of MULTI_KEYS) {
    for (const v of filters[key]) chips.push({ key: `${key}-${v}`, label: v, remove: () => toggleValue(key, v) })
  }
  if (filters.budget) chips.push({ key: 'budget', label: BUDGETS.find((b) => b.id === filters.budget)?.label ?? filters.budget, remove: () => setFilter('budget', '') })
  if (filters.year) chips.push({ key: 'year', label: `${filters.year} & newer`, remove: () => setFilter('year', '') })
  if (filters.km) chips.push({ key: 'km', label: KM_RANGES.find((k) => k.id === filters.km)?.label ?? filters.km, remove: () => setFilter('km', '') })
  if (filters.location) chips.push({ key: 'location', label: filters.location, remove: () => setFilter('location', '') })

  if (!chips.length) return null

  return (
    <div className="mb-6 flex flex-wrap items-center gap-2">
      <AnimatePresence initial={false}>
        {chips.map((chip) => (
          <motion.button
            key={chip.key}
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={chip.remove}
            className="group flex items-center gap-1.5 rounded-full border border-electric-200 bg-electric-50 py-1.5 pr-2 pl-3.5 text-[13px] font-semibold text-electric-700 transition hover:border-electric-400"
            aria-label={`Remove filter ${chip.label}`}
          >
            {chip.label}
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-electric-200/60 transition group-hover:bg-electric-500 group-hover:text-white">
              <X className="h-3 w-3" />
            </span>
          </motion.button>
        ))}
      </AnimatePresence>
      <button onClick={clearAll} className="ml-1 text-[13px] font-semibold text-slate-500 underline-offset-4 hover:text-navy-900 hover:underline">
        Clear all
      </button>
    </div>
  )
}
