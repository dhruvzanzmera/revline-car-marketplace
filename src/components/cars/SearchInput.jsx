import { Search, X } from 'lucide-react'
import { useEffect, useState } from 'react'

/**
 * Search box with local state, synced to `value` (the URL) after a short pause.
 * Router navigations run as transitions, so binding the input straight to the
 * URL would drop keystrokes while typing.
 */
export default function SearchInput({ value, onChange, delay = 250 }) {
  const [text, setText] = useState(value)
  const [synced, setSynced] = useState(value)

  // External change (chip removed, "Clear all") → adopt it.
  if (value !== synced) {
    setSynced(value)
    setText(value)
  }

  useEffect(() => {
    if (text === synced) return
    const t = setTimeout(() => {
      setSynced(text)
      onChange(text)
    }, delay)
    return () => clearTimeout(t)
  }, [text, synced, onChange, delay])

  return (
    <div className="mt-8 flex max-w-2xl items-center gap-3 rounded-2xl bg-white p-2 shadow-2xl">
      <Search className="ml-3 h-5 w-5 shrink-0 text-slate-400" />
      <input
        type="search"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search by car name or brand — e.g. “Creta”, “BMW”"
        aria-label="Search cars"
        className="min-w-0 flex-1 bg-transparent py-2.5 text-[15px] text-navy-900 placeholder:text-slate-400 focus:outline-none"
      />
      {text && (
        <button
          onClick={() => {
            setText('')
            setSynced('')
            onChange('')
          }}
          aria-label="Clear search"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-navy-900"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
