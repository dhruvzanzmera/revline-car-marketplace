import carsData from '../data/cars.json'
import { cityOf } from './format'

/** All listings, normalised once. The JSON stays the single source of truth. */
export const cars = carsData.map((car) => ({
  ...car,
  year: Number(car.model),
  city: cityOf(car.location),
}))

export const getCarById = (id) => cars.find((c) => String(c.id) === String(id))

const uniqueSorted = (values) => [...new Set(values)].sort((a, b) => String(a).localeCompare(String(b)))

export const BRANDS = uniqueSorted(cars.map((c) => c.brand))
export const CITIES = uniqueSorted(cars.map((c) => c.city))
export const FUEL_TYPES = uniqueSorted(cars.map((c) => c.fuelType))
export const TRANSMISSIONS = uniqueSorted(cars.map((c) => c.transmission))
export const OWNER_TYPES = uniqueSorted(cars.map((c) => c.owner))
export const YEARS = [...new Set(cars.map((c) => c.year))].sort((a, b) => b - a)

export const BUDGETS = [
  { id: 'u5', label: 'Under ₹5 Lakh', min: 0, max: 500000 },
  { id: '5-8', label: '₹5 – 8 Lakh', min: 500000, max: 800000 },
  { id: '8-12', label: '₹8 – 12 Lakh', min: 800000, max: 1200000 },
  { id: '12-20', label: '₹12 – 20 Lakh', min: 1200000, max: 2000000 },
  { id: 'a20', label: 'Above ₹20 Lakh', min: 2000000, max: Infinity },
]

export const KM_RANGES = [
  { id: 'u25', label: 'Under 25,000 km', max: 25000 },
  { id: 'u50', label: 'Under 50,000 km', max: 50000 },
  { id: 'u75', label: 'Under 75,000 km', max: 75000 },
  { id: 'u100', label: 'Under 1,00,000 km', max: 100000 },
]

export const SORT_OPTIONS = [
  { id: 'relevance', label: 'Recommended' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'newest', label: 'Newest First' },
  { id: 'km-asc', label: 'Lowest Kilometres' },
]

/** Filter keys that hold several comma-separated values in the URL. */
export const MULTI_KEYS = ['brand', 'fuel', 'transmission', 'owner']

export const EMPTY_FILTERS = {
  q: '',
  brand: [],
  budget: '',
  year: '',
  km: '',
  fuel: [],
  transmission: [],
  owner: [],
  location: '',
  sort: 'relevance',
}

export function filterCars(list, f) {
  const q = f.q.trim().toLowerCase()
  const budget = BUDGETS.find((b) => b.id === f.budget)
  const km = KM_RANGES.find((k) => k.id === f.km)
  const minYear = Number(f.year) || 0

  return list.filter((car) => {
    if (q) {
      const haystack = `${car.name} ${car.brand} ${car.year} ${car.fuelType} ${car.location}`.toLowerCase()
      if (!q.split(/\s+/).every((term) => haystack.includes(term))) return false
    }
    if (f.brand.length && !f.brand.includes(car.brand)) return false
    if (budget && (car.price < budget.min || car.price >= budget.max)) return false
    if (minYear && car.year < minYear) return false
    if (km && car.kmDriven > km.max) return false
    if (f.fuel.length && !f.fuel.includes(car.fuelType)) return false
    if (f.transmission.length && !f.transmission.includes(car.transmission)) return false
    if (f.owner.length && !f.owner.includes(car.owner)) return false
    if (f.location && car.city !== f.location) return false
    return true
  })
}

export function sortCars(list, sort) {
  const sorted = [...list]
  switch (sort) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price)
    case 'newest':
      return sorted.sort((a, b) => b.year - a.year || b.id - a.id)
    case 'km-asc':
      return sorted.sort((a, b) => a.kmDriven - b.kmDriven)
    default:
      // Recommended: newer, fewer owners and lower km float up.
      return sorted.sort((a, b) => score(b) - score(a))
  }
}

function score(car) {
  return car.year * 10 - car.kmDriven / 5000 + (car.owner.startsWith('1') ? 15 : 0)
}

/** Same brand first, then nearest in price. */
export function getSimilarCars(car, limit = 3) {
  return cars
    .filter((c) => c.id !== car.id)
    .map((c) => ({
      car: c,
      weight: (c.brand === car.brand ? 0 : 1) + Math.abs(c.price - car.price) / car.price + (c.fuelType === car.fuelType ? 0 : 0.2),
    }))
    .sort((a, b) => a.weight - b.weight)
    .slice(0, limit)
    .map((x) => x.car)
}

export const getFeaturedCars = (limit = 4) => sortCars(cars, 'relevance').slice(0, limit)

/** Higher id = listed more recently. */
export const getRecentCars = (limit = 6) => [...cars].sort((a, b) => b.id - a.id).slice(0, limit)

/** One entry per brand: listing count, starting price, fuel types and a cover car (newest). */
export function getBrandSummaries() {
  return BRANDS.map((brand) => {
    const list = cars.filter((c) => c.brand === brand)
    return {
      brand,
      count: list.length,
      minPrice: Math.min(...list.map((c) => c.price)),
      fuels: [...new Set(list.map((c) => c.fuelType))],
      cover: [...list].sort((a, b) => b.year - a.year)[0],
    }
  }).sort((a, b) => b.count - a.count || a.brand.localeCompare(b.brand))
}

/** Sample seller profile for a listing (demo data until a backend exists). */
export function getSeller(car) {
  const dealer = car.id % 3 !== 0
  return {
    name: dealer ? `Revline Assured · ${car.city}` : 'Private Seller',
    type: dealer ? 'Verified Dealer' : 'Individual Owner',
    phone: '+91 98765 43210',
    whatsapp: '919876543210',
    rating: dealer ? 4.8 : 4.6,
    responseTime: dealer ? 'Usually replies within 1 hour' : 'Usually replies within a day',
    memberSince: dealer ? 2019 : 2023,
  }
}
