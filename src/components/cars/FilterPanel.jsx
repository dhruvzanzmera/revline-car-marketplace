import { Check, RotateCcw } from 'lucide-react'
import { BRANDS, BUDGETS, CITIES, cars, FUEL_TYPES, KM_RANGES, OWNER_TYPES, TRANSMISSIONS, YEARS } from '../../utils/cars'

function Section({ title, children }) {
  return (
    <div role="group" aria-label={title} className="border-b border-slate-100 py-5 first:pt-0 last:border-0 last:pb-0">
      <h3 className="mb-3 font-sans text-sm font-bold text-navy-900">{title}</h3>
      {children}
    </div>
  )
}

function Pill({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-lg border px-3 py-1.5 text-[13px] font-semibold transition ${
        active
          ? 'border-electric-500 bg-electric-500 text-white shadow-glow'
          : 'border-slate-200 bg-white text-slate-600 hover:border-electric-300 hover:text-electric-600'
      }`}
    >
      {children}
    </button>
  )
}

function RadioRow({ active, onClick, label }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left text-sm transition hover:bg-slate-50 ${active ? 'font-semibold text-navy-900' : 'text-slate-600'}`}
    >
      <span className={`flex h-4 w-4 items-center justify-center rounded-full border-2 transition ${active ? 'border-electric-500' : 'border-slate-300'}`}>
        {active && <span className="h-2 w-2 rounded-full bg-electric-500" />}
      </span>
      {label}
    </button>
  )
}

const brandCount = (brand) => cars.filter((c) => c.brand === brand).length

export default function FilterPanel({ filters, setFilter, toggleValue, clearAll, activeCount }) {
  // Clicking the active radio option again clears it.
  const pick = (key, id) => setFilter(key, filters[key] === id ? '' : id)

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-bold">Filters</h2>
        {activeCount > 0 && (
          <button onClick={clearAll} className="flex items-center gap-1 text-sm font-semibold text-electric-600 hover:text-electric-700">
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        )}
      </div>

      <Section title="Brand">
        <div className="space-y-1">
          {BRANDS.map((brand) => {
            const active = filters.brand.includes(brand)
            return (
              <label key={brand} className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 text-sm transition hover:bg-slate-50">
                <input type="checkbox" className="peer sr-only" checked={active} onChange={() => toggleValue('brand', brand)} />
                <span className={`flex h-[18px] w-[18px] items-center justify-center rounded-md border-2 transition peer-focus-visible:ring-2 peer-focus-visible:ring-electric-300 ${active ? 'border-electric-500 bg-electric-500' : 'border-slate-300'}`}>
                  {active && <Check className="h-3 w-3 text-white" strokeWidth={3} />}
                </span>
                <span className={`flex-1 ${active ? 'font-semibold text-navy-900' : 'text-slate-600'}`}>{brand}</span>
                <span className="text-xs text-slate-400">{brandCount(brand)}</span>
              </label>
            )
          })}
        </div>
      </Section>

      <Section title="Budget">
        <div role="radiogroup" className="space-y-0.5">
          {BUDGETS.map((b) => (
            <RadioRow key={b.id} label={b.label} active={filters.budget === b.id} onClick={() => pick('budget', b.id)} />
          ))}
        </div>
      </Section>

      <Section title="Manufacturing year">
        <select className="input" value={filters.year} onChange={(e) => setFilter('year', e.target.value)} aria-label="Minimum manufacturing year">
          <option value="">Any year</option>
          {YEARS.map((y) => (
            <option key={y} value={y}>{y} & newer</option>
          ))}
        </select>
      </Section>

      <Section title="Kilometres driven">
        <div role="radiogroup" className="space-y-0.5">
          {KM_RANGES.map((k) => (
            <RadioRow key={k.id} label={k.label} active={filters.km === k.id} onClick={() => pick('km', k.id)} />
          ))}
        </div>
      </Section>

      <Section title="Fuel type">
        <div className="flex flex-wrap gap-2">
          {FUEL_TYPES.map((v) => (
            <Pill key={v} active={filters.fuel.includes(v)} onClick={() => toggleValue('fuel', v)}>{v}</Pill>
          ))}
        </div>
      </Section>

      <Section title="Transmission">
        <div className="flex flex-wrap gap-2">
          {TRANSMISSIONS.map((v) => (
            <Pill key={v} active={filters.transmission.includes(v)} onClick={() => toggleValue('transmission', v)}>{v}</Pill>
          ))}
        </div>
      </Section>

      <Section title="Ownership">
        <div className="flex flex-wrap gap-2">
          {OWNER_TYPES.map((v) => (
            <Pill key={v} active={filters.owner.includes(v)} onClick={() => toggleValue('owner', v)}>{v}</Pill>
          ))}
        </div>
      </Section>

      <Section title="Location">
        <select className="input" value={filters.location} onChange={(e) => setFilter('location', e.target.value)} aria-label="Location">
          <option value="">All cities</option>
          {CITIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </Section>
    </div>
  )
}
