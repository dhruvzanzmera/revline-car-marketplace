import { ArrowRight } from 'lucide-react'
import { Link } from '../common/Link'
import { getFeaturedCars } from '../../utils/cars'
import CarGrid from '../cars/CarGrid'
import SectionHeading from '../common/SectionHeading'

export default function FeaturedCars() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Featured"
          title="Handpicked for you"
          subtitle="Low-mileage, first-owner gems our inspectors loved — priced right and ready to drive home."
          action={
            <Link to="/cars" className="btn-outline">
              View all cars <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <CarGrid cars={getFeaturedCars(4)} columns="sm:grid-cols-2 xl:grid-cols-4" />
      </div>
    </section>
  )
}
