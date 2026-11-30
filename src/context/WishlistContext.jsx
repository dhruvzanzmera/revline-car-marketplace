import { useCallback, useMemo } from 'react'
import { toast } from 'react-toastify'
import useLocalStorage from '../hooks/useLocalStorage'
import { cars } from '../utils/cars'
import { WishlistContext } from './wishlist-context'

export function WishlistProvider({ children }) {
  const [ids, setIds] = useLocalStorage('revline:wishlist', [])

  // Drop ids that no longer exist in the dataset.
  const items = useMemo(() => ids.map((id) => cars.find((c) => c.id === id)).filter(Boolean), [ids])

  const isSaved = useCallback((id) => ids.includes(id), [ids])

  const toggle = useCallback(
    (car) => {
      const saved = ids.includes(car.id)
      setIds((prev) => (saved ? prev.filter((x) => x !== car.id) : [...prev, car.id]))
      if (saved) toast.info(`Removed ${car.name} from wishlist`, { toastId: `wl-${car.id}` })
      else toast.success(`Saved ${car.name} to wishlist`, { toastId: `wl-${car.id}` })
    },
    [ids, setIds],
  )

  const clear = useCallback(() => {
    setIds([])
    toast.info('Wishlist cleared')
  }, [setIds])

  const value = useMemo(() => ({ items, count: items.length, isSaved, toggle, clear }), [items, isSaved, toggle, clear])

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}
