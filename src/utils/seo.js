// schema.org JSON-LD builders for rich search results.
import { absoluteUrl, SITE } from '../config/site'
import { COMPANY } from '../data/content'

export const organizationSchema = () => ({
  '@type': 'AutoDealer',
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  url: SITE.url,
  logo: absoluteUrl('/icon-512.png'),
  image: absoluteUrl(SITE.ogImage),
  description: SITE.description,
  email: COMPANY.email,
  telephone: COMPANY.phone.replace(/\s/g, ''),
  address: { '@type': 'PostalAddress', streetAddress: COMPANY.address, addressRegion: 'Gujarat', addressCountry: 'IN' },
  areaServed: 'Gujarat, India',
  openingHours: 'Mo-Sa 09:30-19:30',
})

export const websiteSchema = () => ({
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  url: SITE.url,
  publisher: { '@id': `${SITE.url}/#organization` },
  inLanguage: 'en-IN',
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: `${SITE.url}/cars?q={search_term_string}` },
    'query-input': 'required name=search_term_string',
  },
})

export const breadcrumbSchema = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: absoluteUrl(item.path) })),
})

export const carSchema = (car) => ({
  '@type': 'Car',
  name: `${car.year} ${car.name}`,
  description: car.description,
  image: absoluteUrl(car.image),
  url: absoluteUrl(`/cars/${car.id}`),
  brand: { '@type': 'Brand', name: car.brand },
  vehicleModelDate: String(car.year),
  mileageFromOdometer: { '@type': 'QuantitativeValue', value: car.kmDriven, unitCode: 'KMT' },
  fuelType: car.fuelType,
  vehicleTransmission: car.transmission,
  color: car.color,
  itemCondition: 'https://schema.org/UsedCondition',
  offers: {
    '@type': 'Offer',
    price: car.price,
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
    itemCondition: 'https://schema.org/UsedCondition',
    url: absoluteUrl(`/cars/${car.id}`),
    seller: { '@id': `${SITE.url}/#organization` },
    areaServed: car.location,
  },
})

export const faqSchema = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

export const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes })
