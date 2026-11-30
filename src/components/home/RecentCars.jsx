import { animate, motion, useMotionValue } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { getRecentCars } from '../../utils/cars'
import CarCard from '../cars/CarCard'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'

const CARS = getRecentCars(8)
const GAP = 24 // px, matches gap-6
const SPRING = { type: 'spring', stiffness: 260, damping: 32, mass: 0.9 }

/** Cards visible at once for the current viewport (Tailwind sm / lg / xl breakpoints). */
function usePerView() {
  const get = () => {
    if (typeof window === 'undefined') return 4
    const w = window.innerWidth
    return w >= 1280 ? 4 : w >= 1024 ? 3 : w >= 640 ? 2 : 1
  }
  const [perView, setPerView] = useState(get)
  useEffect(() => {
    const onResize = () => setPerView(get())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return perView
}

export default function RecentCars() {
  const perView = usePerView()
  const viewport = useRef(null)
  const [width, setWidth] = useState(0)
  const [start, setStart] = useState(0)
  const x = useMotionValue(0)
  const dragged = useRef(false)

  const maxStart = Math.max(0, CARS.length - perView)
  const slideW = width ? (width - GAP * (perView - 1)) / perView : 0
  const step = slideW + GAP
  const index = Math.min(start, maxStart)

  // Track viewport width so slides are always whole cards.
  useLayoutEffect(() => {
    const el = viewport.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Glide to the current index (also re-aligns instantly after a resize).
  const lastStep = useRef(step)
  useEffect(() => {
    const resized = lastStep.current !== step
    lastStep.current = step
    if (resized) x.set(-index * step)
    else {
      const controls = animate(x, -index * step, SPRING)
      return () => controls.stop()
    }
  }, [index, step, x])

  const go = useCallback((i) => setStart(Math.max(0, Math.min(i, maxStart))), [maxStart])

  // Dots = page positions, the last one clamped so it always shows full cards.
  const pages = []
  for (let i = 0; i < maxStart + perView; i += perView) pages.push(Math.min(i, maxStart))
  const pageStarts = [...new Set(pages)]
  const activePage = pageStarts.reduce((best, p, i) => (Math.abs(p - index) < Math.abs(pageStarts[best] - index) ? i : best), 0)

  const onDragEnd = (_, info) => {
    const projected = -x.get() - info.velocity.x * 0.2
    const target = Math.round(projected / step)
    if (target === index) animate(x, -index * step, SPRING)
    else go(target)
  }

  const arrow = (dir) => {
    const disabled = dir < 0 ? index === 0 : index >= maxStart
    const Icon = dir < 0 ? ChevronLeft : ChevronRight
    return (
      <button
        onClick={() => go(index + dir * perView)}
        disabled={disabled}
        key={dir}
        aria-label={dir < 0 ? 'Previous cars' : 'Next cars'}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-900 transition hover:border-electric-500 hover:bg-electric-500 hover:text-white disabled:pointer-events-none disabled:opacity-35"
      >
        <Icon className="h-5 w-5" />
      </button>
    )
  }

  return (
    <section className="py-20 sm:py-24" aria-roledescription="carousel" aria-label="Recently added cars">
      <div className="container-page">
        <SectionHeading
          eyebrow="Just in"
          title="Recently added"
          subtitle="Fresh arrivals from verified dealers and owners. Good cars don’t wait long."
          action={
            maxStart > 0 && (
              <div className="flex gap-2">
                {arrow(-1)}
                {arrow(1)}
              </div>
            )
          }
        />

        <Reveal>
          {/* overflow-x: clip hides off-screen cards but lets hover lift/shadows show vertically */}
          <div ref={viewport} className="overflow-x-clip py-3">
            <motion.ul
              className="flex cursor-grab touch-pan-y active:cursor-grabbing [&_a]:[-webkit-user-drag:none] [&_img]:[-webkit-user-drag:none]"
              style={{ x, gap: GAP }}
              drag={maxStart > 0 ? 'x' : false}
              dragConstraints={{ left: -maxStart * step, right: 0 }}
              dragElastic={0.12}
              dragMomentum={false}
              onDragStart={() => (dragged.current = true)}
              onDragEnd={onDragEnd}
              // A drag shouldn't count as a click on the card link underneath.
              onClickCapture={(e) => {
                if (dragged.current) {
                  e.preventDefault()
                  e.stopPropagation()
                  dragged.current = false
                }
              }}
              onPointerDown={() => (dragged.current = false)}
              // Stop the browser's native link/image drag from hijacking the swipe.
              onDragStartCapture={(e) => e.preventDefault()}
            >
              {CARS.map((car, i) => (
                <li
                  key={car.id}
                  className="shrink-0 select-none"
                  style={{ width: slideW || `calc((100% - ${GAP * (perView - 1)}px) / ${perView})` }}
                  aria-hidden={i < index || i >= index + perView}
                  // Keep off-screen cards out of the tab order.
                  inert={i < index || i >= index + perView ? true : undefined}
                >
                  <CarCard car={car} />
                </li>
              ))}
            </motion.ul>
          </div>
        </Reveal>

        {pageStarts.length > 1 && (
          <div className="mt-6 flex justify-center gap-2">
            {pageStarts.map((p, i) => (
              <button
                key={p}
                onClick={() => go(p)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === activePage}
                className={`h-2 rounded-full transition-all duration-300 ${i === activePage ? 'w-8 bg-electric-500' : 'w-2 bg-slate-300 hover:bg-slate-400'}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
