import BrowseBrands from '../components/home/BrowseBrands'
import CTASection from '../components/home/CTASection'
import FeaturedCars from '../components/home/FeaturedCars'
import Hero from '../components/home/Hero'
import HowItWorks from '../components/home/HowItWorks'
import RecentCars from '../components/home/RecentCars'
import Testimonials from '../components/home/Testimonials'
import WhyChooseUs from '../components/home/WhyChooseUs'
import useSEO from '../hooks/useSEO'
import { graph, organizationSchema, websiteSchema } from '../utils/seo'

export default function Home() {
  useSEO({ jsonLd: graph(organizationSchema(), websiteSchema()) })
  return (
    <>
      <Hero />
      <FeaturedCars />
      <BrowseBrands />
      <RecentCars />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <CTASection />
    </>
  )
}
