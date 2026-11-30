import { motion } from 'framer-motion'
import { staggerContainer } from '../../utils/motion'
import CarCard from './CarCard'

export default function CarGrid({ cars, view = 'grid', columns = 'sm:grid-cols-2 lg:grid-cols-3', animateOnView = true }) {
  const motionProps = animateOnView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-40px' } }
    : { initial: 'hidden', animate: 'show' }
  return (
    <motion.div
      variants={staggerContainer}
      {...motionProps}
      className={view === 'list' ? 'grid gap-5' : `grid gap-6 ${columns}`}
    >
      {cars.map((car) => (
        <CarCard key={car.id} car={car} view={view} />
      ))}
    </motion.div>
  )
}
