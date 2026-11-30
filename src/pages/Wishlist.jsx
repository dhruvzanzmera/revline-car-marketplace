import { Heart, Search, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Link } from '../components/common/Link'
import CarGrid from '../components/cars/CarGrid'
import EmptyState from '../components/common/EmptyState'
import Modal from '../components/common/Modal'
import PageHeader from '../components/common/PageHeader'
import useSEO from '../hooks/useSEO'
import useWishlist from '../hooks/useWishlist'
import { formatPrice } from '../utils/format'

export default function Wishlist() {
  useSEO({ title: 'Your Wishlist', description: 'Cars you have saved on Revline.', noindex: true })
  const { items, count, clear } = useWishlist()
  const [confirm, setConfirm] = useState(false)
  const total = items.reduce((sum, c) => sum + c.price, 0)

  return (
    <>
      <PageHeader
        eyebrow="Wishlist"
        title="Your saved cars"
        subtitle="Keep track of the cars you love. Your wishlist is saved on this device."
        crumbs={[{ label: 'Wishlist' }]}
      >
        {count > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-xl bg-white/10 px-4 py-2 text-sm text-slate-200 ring-1 ring-white/15">
              <strong className="text-white">{count}</strong> saved {count === 1 ? 'car' : 'cars'}
            </span>
            <span className="rounded-xl bg-white/10 px-4 py-2 text-sm text-slate-200 ring-1 ring-white/15">
              Price range <strong className="text-white">{formatPrice(Math.min(...items.map((c) => c.price)))} – {formatPrice(Math.max(...items.map((c) => c.price)))}</strong>
            </span>
            <span className="hidden rounded-xl bg-white/10 px-4 py-2 text-sm text-slate-200 ring-1 ring-white/15 sm:inline">
              Avg. <strong className="text-white">{formatPrice(Math.round(total / count))}</strong>
            </span>
          </div>
        )}
      </PageHeader>

      <section className="py-12 sm:py-16">
        <div className="container-page">
          {count === 0 ? (
            <EmptyState
              icon={Heart}
              title="Your wishlist is empty"
              message="Tap the heart on any car to save it here. Compare your favourites and come back anytime."
            >
              <Link to="/cars" className="btn-primary"><Search className="h-4 w-4" /> Browse cars</Link>
            </EmptyState>
          ) : (
            <>
              <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-slate-500">Tap the heart again to remove a car.</p>
                <button onClick={() => setConfirm(true)} className="btn-outline !py-2.5 hover:!border-rose-200 hover:!text-rose-600">
                  <Trash2 className="h-4 w-4" /> Clear all
                </button>
              </div>
              <CarGrid key={items.map((c) => c.id).join('-')} cars={items} columns="sm:grid-cols-2 lg:grid-cols-3" animateOnView={false} />
            </>
          )}
        </div>
      </section>

      <Modal open={confirm} onClose={() => setConfirm(false)} title="Clear your wishlist?">
        <p className="text-slate-600">This removes all {count} saved cars from this device. This can’t be undone.</p>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={() => setConfirm(false)} className="btn-outline">Cancel</button>
          <button
            onClick={() => {
              clear()
              setConfirm(false)
            }}
            className="btn bg-rose-600 text-white hover:bg-rose-700"
          >
            Clear wishlist
          </button>
        </div>
      </Modal>
    </>
  )
}
