import { AnimatePresence, motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import useWishlist from '../../hooks/useWishlist'

export default function WishlistButton({ car, variant = 'float', className = '' }) {
  const { isSaved, toggle } = useWishlist()
  const saved = isSaved(car.id)

  const onClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggle(car)
  }

  if (variant === 'full') {
    return (
      <button onClick={onClick} aria-pressed={saved} className={`btn-outline ${saved ? '!border-rose-200 !bg-rose-50 !text-rose-600' : ''} ${className}`}>
        <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
        {saved ? 'Saved to wishlist' : 'Save to wishlist'}
      </button>
    )
  }

  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.85 }}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${car.name} from wishlist` : `Save ${car.name} to wishlist`}
      className={`flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur transition hover:scale-110 hover:bg-white ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={saved ? 'on' : 'off'}
          initial={{ scale: 0.3, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.3, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 18 }}
        >
          <Heart className={`h-[18px] w-[18px] ${saved ? 'fill-rose-500 text-rose-500' : 'text-navy-900'}`} />
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}
