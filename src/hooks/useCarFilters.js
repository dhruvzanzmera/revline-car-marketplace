import { useCallback, useEffect, useMemo, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { EMPTY_FILTERS, MULTI_KEYS } from '../utils/cars'

function parse(params) {
  const f = { ...EMPTY_FILTERS }
  for (const key of Object.keys(EMPTY_FILTERS)) {
    const raw = params.get(key)
    if (raw == null || raw === '') continue
    f[key] = MULTI_KEYS.includes(key) ? raw.split(',').filter(Boolean) : raw
  }
  return f
}

function serialize(filters) {
  const out = new URLSearchParams()
  for (const [key, value] of Object.entries(filters)) {
    const v = Array.isArray(value) ? value.join(',') : value
    if (v && v !== EMPTY_FILTERS[key]) out.set(key, v)
  }
  return out
}

/**
 * Filters live in the URL (?brand=Kia,Honda&budget=8-12&sort=newest) so results
 * are shareable, survive refresh and can be deep-linked from the home page.
 * Every update derives from the latest params, so rapid changes (typing) never
 * overwrite each other.
 */
export default function useCarFilters() {
  const [params, setParams] = useSearchParams()
  const filters = useMemo(() => parse(params), [params])

  // Latest params including writes not yet rendered (React Router's functional
  // setter still reads the last rendered value).
  const latest = useRef(params)
  useEffect(() => {
    latest.current = params
  }, [params])

  const update = useCallback(
    (fn) => {
      const next = serialize(fn(parse(latest.current)))
      latest.current = next
      setParams(next, { replace: true })
    },
    [setParams],
  )

  const setFilter = useCallback((key, value) => update((f) => ({ ...f, [key]: value })), [update])

  const toggleValue = useCallback(
    (key, value) =>
      update((f) => ({ ...f, [key]: f[key].includes(value) ? f[key].filter((v) => v !== value) : [...f[key], value] })),
    [update],
  )

  const clearAll = useCallback(() => update((f) => ({ ...EMPTY_FILTERS, sort: f.sort })), [update])

  const activeCount = useMemo(
    () =>
      Object.entries(filters).reduce((n, [key, value]) => {
        if (key === 'sort') return n
        return n + (Array.isArray(value) ? value.length : value ? 1 : 0)
      }, 0),
    [filters],
  )

  return { filters, setFilter, toggleValue, clearAll, activeCount }
}
