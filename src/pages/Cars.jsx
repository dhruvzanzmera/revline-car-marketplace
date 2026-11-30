import { AnimatePresence, motion } from 'framer-motion'
import { LayoutGrid, List, SearchX, SlidersHorizontal, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import ActiveFilterChips from '../components/cars/ActiveFilterChips'
import CarGrid from '../components/cars/CarGrid'
import FilterPanel from '../components/cars/FilterPanel'
import SearchInput from '../components/cars/SearchInput'
import EmptyState from '../components/common/EmptyState'
import PageHeader from '../components/common/PageHeader'
import useCarFilters from '../hooks/useCarFilters'
import useSEO from '../hooks/useSEO'
import useLocalStorage from '../hooks/useLocalStorage'
import { BRANDS, cars, filterCars, SORT_OPTIONS, sortCars } from '../utils/cars'

export default function Cars() {
  const filterApi = useCarFilters()
  const { filters, setFilter, clearAll, activeCount } = filterApi
  const brandTitle = filters.brand.length === 1 ? `Used ${filters.brand[0]} Cars for Sale` : 'Browse Used Cars for Sale'
  useSEO({
    title: brandTitle,
    description: `${brandTitle} in Gujarat. ${cars.length} inspected pre-owned cars from ${BRANDS.slice(0, 5).join(', ')} and more — filter by budget, year, kilometres, fuel and transmission.`,
  })
  const [view, setView] = useLocalStorage('revline:view', 'grid')
  const [drawer, setDrawer] = useState(false)
  const setQuery = useCallback((q) => setFilter('q', q), [setFilter])

  const results = useMemo(() => sortCars(filterCars(cars, filters), filters.sort), [filters])
  const gridKey = results.map((c) => c.id).join('-') + view

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [drawer])

  return (
    <>
      <PageHeader
        eyebrow="Marketplace"
        title="Browse pre-owned cars"
        subtitle="Inspected cars with transparent pricing. Filter by what matters to you."
        crumbs={[{ label: 'Browse Cars' }]}
      >
        <SearchInput value={filters.q} onChange={setQuery} />
      </PageHeader>

      <section className="py-10 sm:py-12">
        <div className="container-page grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="hidden lg:block">
            <div className="card sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto p-6">
              <FilterPanel {...filterApi} />
            </div>
          </aside>

          <div className="min-w-0">
            {/* Toolbar */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-slate-500" aria-live="polite">
                Showing <span className="font-bold text-navy-900">{results.length}</span> of {cars.length} cars
              </p>
              <div className="flex items-center gap-2">
                <button onClick={() => setDrawer(true)} className="btn-outline !py-2.5 lg:hidden">
                  <SlidersHorizontal className="h-4 w-4" /> Filters
                  {activeCount > 0 && <span className="rounded-full bg-electric-500 px-1.5 text-xs text-white">{activeCount}</span>}
                </button>
                <select
                  value={filters.sort}
                  onChange={(e) => setFilter('sort', e.target.value)}
                  aria-label="Sort cars"
                  className="input !w-auto !py-2.5 font-semibold"
                >
                  {SORT_OPTIONS.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                </select>
                <div className="hidden rounded-xl border border-slate-200 bg-white p-1 sm:flex" role="group" aria-label="View mode">
                  {[
                    { id: 'grid', icon: LayoutGrid },
                    { id: 'list', icon: List },
                  ].map(({ id, icon: Icon }) => (
                    <button
                      key={id}
                      onClick={() => setView(id)}
                      aria-pressed={view === id}
                      aria-label={`${id} view`}
                      className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${view === id ? 'bg-navy-900 text-white' : 'text-slate-400 hover:text-navy-900'}`}
                    >
                      <Icon className="h-4 w-4" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <ActiveFilterChips {...filterApi} />

            {results.length ? (
              <CarGrid key={gridKey} cars={results} view={view} columns="sm:grid-cols-2 xl:grid-cols-3" animateOnView={false} />
            ) : (
              <EmptyState
                icon={SearchX}
                title="No cars match your filters"
                message="Try widening your budget, removing a filter or searching for a different brand."
              >
                <button onClick={clearAll} className="btn-primary">Clear all filters</button>
              </EmptyState>
            )}
          </div>
        </div>
      </section>

      {/* Mobile filter drawer (portalled so page transforms can't offset it) */}
      {createPortal(
      <AnimatePresence>
        {drawer && (
          <motion.div className="fixed inset-0 z-[70] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm" onClick={() => setDrawer(false)} />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute top-0 left-0 flex h-full w-[88%] max-w-sm flex-col bg-white shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
            >
              <div className="flex items-center justify-end px-5 pt-4">
                <button onClick={() => setDrawer(false)} aria-label="Close filters" className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 pb-6">
                <FilterPanel {...filterApi} />
              </div>
              <div className="border-t border-slate-100 p-4">
                <button onClick={() => setDrawer(false)} className="btn-primary w-full">
                  Show {results.length} {results.length === 1 ? 'car' : 'cars'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
        document.body,
      )}
    </>
  )
}
